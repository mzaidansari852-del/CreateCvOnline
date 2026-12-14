import { NextResponse, type NextRequest } from 'next/server';

import { fulfilPayment, getPayment, markPaymentStatus, refundPayment } from '@/lib/db/payments';
import {
  decidePayPalCaptureCompleted,
  decidePayPalRefund,
  fetchPayPalCapture,
  gatewayFor,
  readPayPalCustomId,
  readPayPalRefundCaptureId,
} from '@/lib/payments';
import { isPayPalConfigured } from '@/lib/env';
import { isPurchasablePlan } from '@/lib/plans';
import type { PlanId } from '@/types/user';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/**
 * PayPal webhook receiver.
 *
 * The browser-driven capture flow is the happy path; this endpoint is the safety net for
 * the cases it cannot cover — the user closing the tab mid-redirect, a payment that
 * settles asynchronously, or a refund issued later from the PayPal dashboard.
 *
 * Every event is signature-verified against PayPal's API before it is acted on. When
 * `PAYPAL_WEBHOOK_ID` is not configured, verification is impossible, so events are
 * rejected rather than trusted — an unauthenticated endpoint that grants paid access
 * would be the single worst bug in this codebase.
 *
 * The decisions themselves live in `lib/payments/paypal.ts` (`decidePayPal*`), where they
 * are unit-tested; this file only gathers the facts and applies the verdict.
 */

interface WebhookResource {
  id?: string;
  status?: string;
  custom_id?: string;
  supplementary_data?: { related_ids?: { order_id?: string } };
  amount?: { value?: string; currency_code?: string };
  links?: { rel?: string; href?: string }[];
}

const REFUND_EVENTS = new Set(['PAYMENT.CAPTURE.REFUNDED', 'PAYMENT.CAPTURE.REVERSED']);

export async function POST(request: NextRequest): Promise<NextResponse> {
  if (!isPayPalConfigured()) {
    return NextResponse.json({ error: 'not-configured' }, { status: 503 });
  }

  const rawBody = await request.text();

  const headers: Record<string, string> = {};
  request.headers.forEach((value, key) => {
    headers[key.toLowerCase()] = value;
  });

  const verified = await gatewayFor('paypal').verifyWebhook(headers, rawBody);
  if (!verified) {
    console.warn('[paypal] rejected an unverified webhook');
    return NextResponse.json({ error: 'signature-verification-failed' }, { status: 401 });
  }

  let event: { event_type?: string; resource?: WebhookResource };
  try {
    event = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: 'invalid-json' }, { status: 400 });
  }

  const type = event.event_type ?? '';
  const resource = event.resource ?? {};

  try {
    if (REFUND_EVENTS.has(type)) return await handleRefund(type, resource);
    return await handlePaymentEvent(type, resource);
  } catch (error) {
    console.error('[paypal] webhook handling failed', type, error);
    // A 500 makes PayPal retry with backoff, which is what we want for a transient fault.
    return NextResponse.json({ error: 'handler-failed' }, { status: 500 });
  }
}

/** Order and capture events: the resource is the order or the capture itself. */
async function handlePaymentEvent(type: string, resource: WebhookResource): Promise<NextResponse> {
  const identity = readPayPalCustomId(resource.custom_id);

  // Without a custom_id we cannot attribute the event to an account. Acknowledge it so
  // PayPal stops retrying, and log it for manual reconciliation.
  if (!identity || !isPurchasablePlan(identity.planId)) {
    console.warn('[paypal] webhook without a resolvable custom_id', type, resource.id);
    return NextResponse.json({ received: true, handled: false });
  }

  const orderId = resource.supplementary_data?.related_ids?.order_id ?? resource.id ?? '';
  if (!orderId) return NextResponse.json({ received: true, handled: false });

  const { userId } = identity;
  const planId = identity.planId as PlanId;
  const ledger = await getPayment(userId, orderId);

  switch (type) {
    case 'CHECKOUT.ORDER.APPROVED':
      // Never move a finished payment backwards.
      if (ledger?.status !== 'completed') await markPaymentStatus(userId, orderId, 'approved');
      break;

    case 'PAYMENT.CAPTURE.COMPLETED': {
      // Re-read from PayPal rather than trusting the event body.
      const capture = await gatewayFor('paypal').getOrder(orderId);
      const decision = decidePayPalCaptureCompleted(capture, ledger, planId);
      if (decision.action === 'fulfil') {
        await fulfilPayment({ userId, planId, capture, provider: 'paypal' });
      } else if (decision.action === 'mark-failed') {
        console.error(
          '[paypal] webhook capture failed verification',
          JSON.stringify({ orderId, expected: ledger?.amount, received: capture.amount }),
        );
        await markPaymentStatus(userId, orderId, 'failed');
      } else if (decision.reason !== 'already-fulfilled') {
        console.warn('[paypal] webhook capture not fulfilled', orderId, decision.reason);
      }
      break;
    }

    case 'PAYMENT.CAPTURE.DENIED':
    case 'PAYMENT.CAPTURE.DECLINED':
      if (ledger?.status !== 'completed') await markPaymentStatus(userId, orderId, 'failed');
      break;

    case 'CHECKOUT.ORDER.VOIDED':
      if (ledger?.status !== 'completed') await markPaymentStatus(userId, orderId, 'cancelled');
      break;

    default:
      return NextResponse.json({ received: true, handled: false, type });
  }

  return NextResponse.json({ received: true, handled: true, type });
}

/**
 * Refunds and reversals: take the plan back.
 *
 * A REFUNDED event carries the refund, not the capture, so the capture is looked up through
 * the refund's `up` link; a REVERSED event carries the capture itself. Either way the
 * capture is then re-read from PayPal, which gives the account (`custom_id`), the order id
 * and whether the refund was full or partial.
 */
async function handleRefund(type: string, resource: WebhookResource): Promise<NextResponse> {
  const captureId =
    type === 'PAYMENT.CAPTURE.REFUNDED' ? readPayPalRefundCaptureId(resource) : resource.id;
  if (!captureId) {
    console.warn('[paypal] refund event without a capture link', type, resource.id);
    return NextResponse.json({ received: true, handled: false });
  }

  const capture = await fetchPayPalCapture(captureId);
  const identity = readPayPalCustomId(capture.customId ?? resource.custom_id);
  const orderId = capture.orderId ?? resource.supplementary_data?.related_ids?.order_id;
  if (!identity || !orderId) {
    console.warn('[paypal] refund could not be attributed', type, captureId);
    return NextResponse.json({ received: true, handled: false });
  }

  const decision = decidePayPalRefund(capture.status);
  if (decision === 'revoke') {
    const { revoked } = await refundPayment(identity.userId, orderId);
    console.info('[paypal] refund recorded', JSON.stringify({ orderId, type, revoked }));
  } else {
    // A partial refund leaves the purchase standing; record nothing, but leave a trace.
    console.info('[paypal] refund not revoking', JSON.stringify({ orderId, type, decision }));
  }

  return NextResponse.json({ received: true, handled: true, type });
}
