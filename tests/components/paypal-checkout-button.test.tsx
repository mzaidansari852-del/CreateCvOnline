import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { appCopy } from '@/lib/i18n/app-copy';

vi.mock('next/navigation', () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock('@/components/i18n/LocaleProvider', () => ({ useCopy: () => appCopy('en') }));

/**
 * On a first visit PayPal's script downloads slowly and its buttons then take a few more
 * seconds to draw. The page used to time the whole thing and, at 10 s, swap the half-drawn
 * card button for the redirect buttons — so the card form only worked after a reload.
 */
describe('PayPalCheckoutButton on a slow first visit', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => {
    vi.useRealTimers();
    delete (window as { paypal?: unknown }).paypal;
    document.head.querySelectorAll('script[src*="paypal.com/sdk"]').forEach((s) => s.remove());
  });

  function fakePayPal(renderMs: number) {
    const button = () => ({
      isEligible: () => true,
      render: () => new Promise<void>((resolve) => setTimeout(resolve, renderMs)),
      close: () => Promise.resolve(),
    });
    return { Buttons: vi.fn(button), FUNDING: { CARD: 'card', PAYPAL: 'paypal' } };
  }

  async function mount() {
    const { PayPalCheckoutButton } = await import('@/components/payments/PayPalCheckoutButton');
    render(
      <PayPalCheckoutButton
        planId="lifetime"
        planName="Lifetime"
        priceLabel="$29"
        sdk={{ clientId: `test-${Math.random()}`, currency: 'USD' }}
      />,
    );
    const script = document.head.querySelector<HTMLScriptElement>('script[src*="paypal.com/sdk"]');
    expect(script).not.toBeNull();
    return script!;
  }

  it('keeps PayPal’s buttons when the script is slow and drawing takes long', async () => {
    const script = await mount();
    // Script arrives after 8 s, then each button takes 5 s to draw: past the old 10 s cut.
    await act(async () => {
      await vi.advanceTimersByTimeAsync(8_000);
      (window as unknown as { paypal: unknown }).paypal = fakePayPal(5_000);
      script.onload?.(new Event('load'));
      await vi.advanceTimersByTimeAsync(3_000);
    });
    // 11 s in: the card button is still drawing, and must not be swapped out.
    expect(screen.getByTestId('paypal-sdk-buttons')).toBeInTheDocument();
    expect(screen.queryByTestId('checkout-submit')).toBeNull();
    await act(async () => {
      await vi.advanceTimersByTimeAsync(10_000);
    });
    expect(screen.getByTestId('paypal-sdk-buttons')).toHaveAttribute('aria-busy', 'false');
  });

  it('falls back to the redirect buttons when PayPal never answers', async () => {
    await mount();
    await act(async () => {
      await vi.advanceTimersByTimeAsync(21_000);
    });
    expect(screen.getByTestId('checkout-submit')).toBeInTheDocument();
    expect(screen.queryByTestId('paypal-sdk-buttons')).toBeNull();
  });
});

describe('loadedElsewhere', () => {
  afterEach(() => vi.restoreAllMocks());

  function navigatedTo(url: string) {
    vi.spyOn(performance, 'getEntriesByType').mockReturnValue([
      { name: url } as PerformanceEntry,
    ]);
  }

  it('is true after an in-app link from another page', async () => {
    const { loadedElsewhere } = await import('@/components/payments/PayPalCheckoutButton');
    window.history.replaceState(null, '', '/payment/checkout?plan=lifetime');
    navigatedTo('https://www.createcvonline.com/fr/tarifs');
    expect(loadedElsewhere()).toBe(true);
  });

  it('is false when the checkout itself was loaded (no reload loop)', async () => {
    const { loadedElsewhere } = await import('@/components/payments/PayPalCheckoutButton');
    window.history.replaceState(null, '', '/payment/checkout?plan=lifetime');
    navigatedTo('https://www.createcvonline.com/payment/checkout?plan=lifetime');
    expect(loadedElsewhere()).toBe(false);
  });
});
