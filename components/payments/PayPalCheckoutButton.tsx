'use client';

import { useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';

import { useCopy } from '@/components/i18n/LocaleProvider';
import { Button } from '@/components/ui/button';
import { Alert } from '@/components/ui/feedback';
import { SecureCheckoutMarks } from './PaymentMarks';
import { trackEvent } from '@/lib/analytics/events';
import { site } from '@/lib/site';
import type { PlanId } from '@/types/user';

/**
 * Starts a PayPal order and hands the payer over to PayPal.
 *
 * The interim counterpart to `PolarCheckoutButton`. Both do the same two things — ask our
 * server for a checkout and navigate to it — which is why the checkout page can mount
 * either one without knowing anything about the gateway behind it.
 *
 * This is deliberately the *only* thing the component knows how to do. It sends a plan
 * id — never an amount — to `/api/payments/paypal/create-order`, which looks the price up
 * in `lib/plans.ts` server-side. A tampered client can at worst ask for a different plan;
 * it cannot change what that plan costs.
 *
 * Two buttons, one order flow: "Pay with card" opens PayPal's card form, so a customer
 * without a PayPal account can pay as a guest; "Pay with PayPal" opens the PayPal login.
 * Only the page PayPal opens on differs (`method`, sent to the server); the order, the
 * price and the capture are the same.
 *
 * The redirect uses `window.location.assign` rather than the Next router on purpose:
 * PayPal is a different origin, and a client-side navigation would be a no-op.
 */

type PayMethod = 'card' | 'paypal';

interface CreateOrderResponse {
  orderId?: string;
  approveUrl?: string | null;
  error?: {
    code?: string;
    message?: string;
    details?: { issue?: string | null; reference?: string | null };
  };
}

/** Only ever send the payer to PayPal itself. */
function isPayPalApproveUrl(value: string): boolean {
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:') return false;
    const host = url.hostname.toLowerCase();
    return host === 'paypal.com' || host === 'www.paypal.com' || host.endsWith('.paypal.com');
  } catch {
    return false;
  }
}

export function PayPalCheckoutButton({
  planId,
  planName,
  priceLabel,
}: {
  planId: PlanId;
  planName: string;
  /** e.g. `$9 per month` — used for the button label and the analytics event. */
  priceLabel: string;
}) {
  const router = useRouter();
  const copy = useCopy();
  /** Which button is waiting, so only that one shows the spinner. */
  const [pending, setPending] = useState<PayMethod | null>(null);
  const [error, setError] = useState<string | null>(null);
  /** PayPal's machine-readable cause plus its support reference, when it gave one. */
  const [diagnostic, setDiagnostic] = useState<string | null>(null);

  const start = useCallback(async (method: PayMethod) => {
    setPending(method);
    setError(null);
    setDiagnostic(null);
    // Tagged with the gateway now that two of them are live: an untagged `checkout_started`
    // cannot be compared against the completions of either one.
    trackEvent('checkout_started', { plan: planId, gateway: 'paypal' });

    try {
      const response = await fetch('/api/payments/paypal/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planId, method }),
      });

      const payload = (await response.json().catch(() => null)) as CreateOrderResponse | null;

      if (!response.ok) {
        if (payload?.error?.code === 'unauthenticated') {
          // The session expired between loading the page and pressing the button.
          router.push(`/login?next=${encodeURIComponent(`/payment/checkout?plan=${planId}`)}`);
          return;
        }
        // The code, not the API's English `message`: the API's is written for whoever
        // reads the logs, this is read by whoever is holding the card, under a translated
        // heading.
        setError(
          copy.checkout.serverError(payload?.error?.code) ?? copy.checkout.paypalStartFailed,
        );
        const issue = payload?.error?.details?.issue;
        const reference = payload?.error?.details?.reference;
        setDiagnostic(
          [
            issue ? copy.checkout.diagnosticCause(issue) : null,
            reference ? copy.checkout.diagnosticReference(reference) : null,
          ]
            .filter(Boolean)
            .join(' · ') || null,
        );
        setPending(null);
        return;
      }

      const approveUrl = payload?.approveUrl;
      if (!approveUrl || !isPayPalApproveUrl(approveUrl)) {
        // The order exists but PayPal did not return a usable approval link. Saying so is
        // better than sending the payer somewhere unexpected.
        setError(copy.checkout.paypalNoApproveUrl(site.supportEmail));
        setPending(null);
        return;
      }

      // Stay in the pending state: the page is about to be replaced by PayPal's.
      window.location.assign(approveUrl);
    } catch {
      setError(copy.checkout.offline);
      setPending(null);
    }
  }, [copy, planId, router]);

  return (
    <div className="flex flex-col gap-3">
      <Button
        onClick={() => start('card')}
        loading={pending === 'card'}
        disabled={pending !== null}
        size="lg"
        fullWidth
        data-testid="checkout-submit"
      >
        {pending === 'card'
          ? copy.checkout.redirectingToPaypal
          : copy.checkout.payWithCard(priceLabel)}
      </Button>
      <Button
        onClick={() => start('paypal')}
        loading={pending === 'paypal'}
        disabled={pending !== null}
        variant="outline"
        size="lg"
        fullWidth
        data-testid="checkout-submit-paypal"
      >
        {pending === 'paypal' ? copy.checkout.redirectingToPaypal : copy.checkout.payWithPaypal}
      </Button>

      {error ? (
        <Alert tone="danger" title={copy.checkout.startFailedTitle}>
          {error}
          {diagnostic ? (
            <span className="mt-2 block font-mono text-2xs break-all opacity-80">{diagnostic}</span>
          ) : null}
        </Alert>
      ) : null}

      <SecureCheckoutMarks label={copy.checkout.securedBy} />

      <p className="text-center text-xs leading-relaxed text-ink-500">
        {copy.checkout.paypalNote(planName)}
      </p>
    </div>
  );
}
