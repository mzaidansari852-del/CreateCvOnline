'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';

import { useCopy } from '@/components/i18n/LocaleProvider';
import { Button } from '@/components/ui/button';
import { Alert } from '@/components/ui/feedback';
import { SecureCheckoutMarks } from './PaymentMarks';
import { trackEvent } from '@/lib/analytics/events';
import { site } from '@/lib/site';
import type { PlanId } from '@/types/user';

/**
 * Starts a PayPal order and takes the payer through it.
 *
 * The interim counterpart to `PolarCheckoutButton`. It sends a plan id — never an amount —
 * to `/api/payments/paypal/create-order`, which looks the price up in `lib/plans.ts`
 * server-side. A tampered client can at worst ask for a different plan; it cannot change
 * what that plan costs.
 *
 * ## Two ways to show it
 *
 * **PayPal's own buttons (preferred, when `sdk` is given).** PayPal's JavaScript SDK renders
 * a black "Debit or Credit Card" button and a yellow PayPal button. The card button opens
 * PayPal's card form *inside this page* — the customer types the card into PayPal's frame,
 * never into ours. Redirecting to PayPal could not do that: in some countries (Morocco, for
 * one) PayPal's own page opens on sign-up and hides the card option in a drop-down, whatever
 * the order asks for. When PayPal approves, the page goes to `/payment/success?token=…`,
 * which captures and verifies exactly as it does for the redirect.
 *
 * **Redirect buttons (fallback).** "Pay with card" and "Pay with PayPal", each sending the
 * payer to PayPal's site. Used when no client id was passed, when the SDK does not load in
 * time (blocked, offline), or when PayPal says the card button is not available to this
 * buyer — so nobody is ever left without a way to pay.
 *
 * The redirect uses `window.location.assign` rather than the Next router on purpose:
 * PayPal is a different origin, and a client-side navigation would be a no-op.
 */

type PayMethod = 'card' | 'paypal';
type SdkState = 'loading' | 'ready' | 'fallback';

interface CreateOrderResponse {
  orderId?: string;
  approveUrl?: string | null;
  error?: {
    code?: string;
    message?: string;
    details?: { issue?: string | null; reference?: string | null };
  };
}

/* -------------------------------------------------------------------------- */
/* PayPal JavaScript SDK                                                       */
/* -------------------------------------------------------------------------- */

interface PayPalButtonsInstance {
  isEligible(): boolean;
  render(container: HTMLElement): Promise<void>;
  close?(): Promise<void>;
}

interface PayPalNamespace {
  Buttons(options: Record<string, unknown>): PayPalButtonsInstance;
  FUNDING: { CARD: string; PAYPAL: string };
}

declare global {
  interface Window {
    paypal?: PayPalNamespace;
  }
}

/**
 * How long to wait for PayPal's *script* before showing the redirect buttons instead.
 *
 * Only the download is timed. On a first visit over a slow connection the script alone
 * can take most of this, and PayPal's buttons then need several more seconds to draw
 * their frames. Timing the whole thing cut the card button off half-drawn on first
 * visits — it worked only after a reload, once the script was cached. Once the script has
 * arrived, PayPal is reachable, so the page waits for its buttons however long they take.
 */
const SDK_TIMEOUT_MS = 20_000;

let sdkPromise: Promise<PayPalNamespace> | null = null;
let sdkKey = '';

/** Loads PayPal's SDK once per page (per client id and currency). */
function loadPayPalSdk(clientId: string, currency: string): Promise<PayPalNamespace> {
  const key = `${clientId}|${currency}`;
  if (sdkPromise && sdkKey === key) return sdkPromise;
  sdkKey = key;
  sdkPromise = new Promise<PayPalNamespace>((resolve, reject) => {
    const params = new URLSearchParams({
      'client-id': clientId,
      currency,
      intent: 'capture',
      commit: 'true',
      components: 'buttons,funding-eligibility',
      'enable-funding': 'card',
    });
    const script = document.createElement('script');
    script.src = `https://www.paypal.com/sdk/js?${params.toString()}`;
    script.async = true;
    script.onload = () =>
      window.paypal ? resolve(window.paypal) : reject(new Error('PayPal SDK missing'));
    script.onerror = () => {
      sdkPromise = null; // allow a later retry
      script.remove();
      reject(new Error('PayPal SDK failed to load'));
    };
    document.head.appendChild(script);
  });
  return sdkPromise;
}

/**
 * True when this document was not loaded as the checkout page itself.
 *
 * Only `/payment/checkout` is served with a Content-Security-Policy that allows PayPal
 * (`next.config.ts`). A browser keeps the policy of the document it *loaded*: arriving by
 * an in-app link (Pricing, the dashboard, the post-login redirect) swaps the page without
 * loading a new document, so the page still runs under the previous route's policy, which
 * blocks PayPal's script. That is why the card button only appeared after a reload.
 */
export function loadedElsewhere(): boolean {
  if (typeof window === 'undefined') return false;
  const entry = performance.getEntriesByType?.('navigation')[0] as
    | PerformanceNavigationTiming
    | undefined;
  if (!entry?.name) return false;
  try {
    return new URL(entry.name).pathname !== window.location.pathname;
  } catch {
    return false;
  }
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
  sdk,
}: {
  planId: PlanId;
  planName: string;
  /** e.g. `$9 per month` — used for the button label and the analytics event. */
  priceLabel: string;
  /**
   * PayPal's public client id and the store currency, to show PayPal's own buttons. The
   * client id is not a secret — PayPal puts it in the page itself. Omit for redirects only.
   */
  sdk?: { clientId: string; currency: string };
}) {
  const router = useRouter();
  const copy = useCopy();
  /** Which redirect button is waiting, so only that one shows the spinner. */
  const [pending, setPending] = useState<PayMethod | null>(null);
  const [error, setError] = useState<string | null>(null);
  /** PayPal's machine-readable cause plus its support reference, when it gave one. */
  const [diagnostic, setDiagnostic] = useState<string | null>(null);
  const [sdkState, setSdkState] = useState<SdkState>(sdk ? 'loading' : 'fallback');

  const cardRef = useRef<HTMLDivElement>(null);
  const paypalRef = useRef<HTMLDivElement>(null);
  // The SDK keeps the callbacks it was given at render time; these keep them current.
  const copyRef = useRef(copy);
  useEffect(() => {
    copyRef.current = copy;
  }, [copy]);

  /**
   * Asks our server for an order. Shared by both ways of paying; returns the order, or
   * `null` after it has shown the customer why not.
   */
  const createOrder = useCallback(
    async (method: PayMethod | 'buttons'): Promise<CreateOrderResponse | null> => {
      setError(null);
      setDiagnostic(null);
      // Tagged with the gateway now that two of them are live: an untagged
      // `checkout_started` cannot be compared against the completions of either one.
      trackEvent('checkout_started', { plan: planId, gateway: 'paypal' });

      let response: Response;
      try {
        response = await fetch('/api/payments/paypal/create-order', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ planId, method }),
        });
      } catch {
        setError(copyRef.current.checkout.offline);
        return null;
      }

      const payload = (await response.json().catch(() => null)) as CreateOrderResponse | null;

      if (!response.ok) {
        if (payload?.error?.code === 'unauthenticated') {
          // The session expired between loading the page and pressing the button.
          router.push(`/login?next=${encodeURIComponent(`/payment/checkout?plan=${planId}`)}`);
          return null;
        }
        // The code, not the API's English `message`: the API's is written for whoever
        // reads the logs, this is read by whoever is holding the card, under a translated
        // heading.
        const text = copyRef.current.checkout;
        setError(text.serverError(payload?.error?.code) ?? text.paypalStartFailed);
        const issue = payload?.error?.details?.issue;
        const reference = payload?.error?.details?.reference;
        setDiagnostic(
          [
            issue ? text.diagnosticCause(issue) : null,
            reference ? text.diagnosticReference(reference) : null,
          ]
            .filter(Boolean)
            .join(' · ') || null,
        );
        return null;
      }

      return payload;
    },
    [planId, router],
  );

  /* ---------------------------- PayPal's buttons ---------------------------- */

  const clientId = sdk?.clientId;
  const currency = sdk?.currency;

  useEffect(() => {
    if (!clientId || !currency) return;
    // Arrived by an in-app link: load this page for real, so it gets the checkout's
    // security policy and PayPal's script is allowed. The reload lands back here with a
    // navigation entry for this path, so it happens at most once.
    if (loadedElsewhere()) {
      window.location.replace(window.location.href);
      return;
    }
    let cancelled = false;
    const rendered: PayPalButtonsInstance[] = [];
    const fallBack = () => {
      if (!cancelled) setSdkState('fallback');
    };
    const timer = window.setTimeout(() => {
      if (!cancelled) setSdkState((state) => (state === 'loading' ? 'fallback' : state));
    }, SDK_TIMEOUT_MS);

    const callbacks = {
      createOrder: async () => {
        const order = await createOrder('buttons');
        // Throwing tells PayPal to close its window; the reason is already on screen.
        if (!order?.orderId) throw new Error('Order could not be created');
        return order.orderId;
      },
      onApprove: async (data: { orderID?: string }) => {
        if (!data.orderID) return;
        // The success page captures and verifies, exactly as after a redirect.
        router.push(
          `/payment/success?plan=${encodeURIComponent(planId)}&token=${encodeURIComponent(data.orderID)}`,
        );
      },
      onError: () => {
        setError((current) => current ?? copyRef.current.checkout.paypalStartFailed);
      },
    };

    loadPayPalSdk(clientId, currency)
      .then(async (paypal) => {
        // PayPal answered: from here on only an error or ineligibility falls back.
        window.clearTimeout(timer);
        if (cancelled) return;
        const card = paypal.Buttons({
          ...callbacks,
          fundingSource: paypal.FUNDING.CARD,
          style: { layout: 'vertical', color: 'black', shape: 'rect', height: 45 },
        });
        // No card button for this buyer: the redirect buttons still offer a card.
        if (!card.isEligible() || !cardRef.current) return fallBack();
        await card.render(cardRef.current);
        rendered.push(card);

        const button = paypal.Buttons({
          ...callbacks,
          fundingSource: paypal.FUNDING.PAYPAL,
          style: { layout: 'vertical', color: 'gold', shape: 'rect', height: 45, label: 'paypal' },
        });
        if (button.isEligible() && paypalRef.current) {
          await button.render(paypalRef.current);
          rendered.push(button);
        }
        // Never resurrect the SDK view after a fallback: its containers are gone by then.
        if (!cancelled) setSdkState((state) => (state === 'loading' ? 'ready' : state));
      })
      .catch(fallBack);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      for (const instance of rendered) void instance.close?.().catch(() => undefined);
    };
  }, [clientId, currency, planId, createOrder, router]);

  /* ---------------------------- Redirect buttons ---------------------------- */

  const startRedirect = useCallback(
    async (method: PayMethod) => {
      setPending(method);
      const order = await createOrder(method);
      if (!order) {
        setPending(null);
        return;
      }
      const approveUrl = order.approveUrl;
      if (!approveUrl || !isPayPalApproveUrl(approveUrl)) {
        // The order exists but PayPal did not return a usable approval link. Saying so is
        // better than sending the payer somewhere unexpected.
        setError(copyRef.current.checkout.paypalNoApproveUrl(site.supportEmail));
        setPending(null);
        return;
      }
      // Stay in the pending state: the page is about to be replaced by PayPal's.
      window.location.assign(approveUrl);
    },
    [createOrder],
  );

  return (
    <div className="flex flex-col gap-3">
      {sdk && sdkState !== 'fallback' ? (
        <div data-testid="paypal-sdk-buttons" aria-busy={sdkState === 'loading'}>
          {sdkState === 'loading' ? (
            <p className="py-3 text-center text-sm text-ink-500">{copy.checkout.loadingPaypal}</p>
          ) : null}
          {/* PayPal renders into these. Keep them in the layout while loading so the
              buttons are sized to the real width. */}
          <div ref={cardRef} />
          <div ref={paypalRef} className="mt-2" />
        </div>
      ) : (
        <>
          <Button
            onClick={() => startRedirect('card')}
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
            onClick={() => startRedirect('paypal')}
            loading={pending === 'paypal'}
            disabled={pending !== null}
            variant="outline"
            size="lg"
            fullWidth
            data-testid="checkout-submit-paypal"
          >
            {pending === 'paypal' ? copy.checkout.redirectingToPaypal : copy.checkout.payWithPaypal}
          </Button>
        </>
      )}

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
