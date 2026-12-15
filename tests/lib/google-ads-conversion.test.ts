import { afterEach, describe, expect, it, vi } from 'vitest';

import { deleteAnalyticsCookies } from '@/lib/analytics/consent';
import { googleAdsSignupTarget, trackEvent } from '@/lib/analytics/events';

/**
 * Google Ads optimises for the conversion it is told about. It must be told about a new
 * account, once, and about nothing else: a conversion on every page view would teach it to
 * buy clicks that never sign up.
 */
describe('Google Ads sign-up conversion', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    delete (window as { gtag?: unknown }).gtag;
  });

  function withGtag() {
    const gtag = vi.fn();
    (window as unknown as { gtag: typeof gtag }).gtag = gtag;
    return gtag;
  }

  it('is off until both the tag id and the label are set', () => {
    expect(googleAdsSignupTarget()).toBeUndefined();
    vi.stubEnv('NEXT_PUBLIC_GOOGLE_ADS_ID', 'AW-1');
    expect(googleAdsSignupTarget()).toBeUndefined();
    vi.stubEnv('NEXT_PUBLIC_GOOGLE_ADS_SIGNUP_LABEL', ' AbC-d ');
    expect(googleAdsSignupTarget()).toBe('AW-1/AbC-d');
  });

  it('sends one conversion on sign-up', () => {
    vi.stubEnv('NEXT_PUBLIC_GOOGLE_ADS_ID', 'AW-1');
    vi.stubEnv('NEXT_PUBLIC_GOOGLE_ADS_SIGNUP_LABEL', 'lbl');
    const gtag = withGtag();
    trackEvent('signup', { method: 'password' });
    const conversions = gtag.mock.calls.filter((c) => c[1] === 'conversion');
    expect(conversions).toEqual([['event', 'conversion', { send_to: 'AW-1/lbl' }]]);
  });

  it('sends no conversion for other events', () => {
    vi.stubEnv('NEXT_PUBLIC_GOOGLE_ADS_ID', 'AW-1');
    vi.stubEnv('NEXT_PUBLIC_GOOGLE_ADS_SIGNUP_LABEL', 'lbl');
    const gtag = withGtag();
    trackEvent('login');
    trackEvent('cv_downloaded');
    expect(gtag.mock.calls.some((c) => c[1] === 'conversion')).toBe(false);
  });

  it('deletes the Google Ads cookie on Decline', () => {
    document.cookie = '_gcl_au=1.1.123; Path=/';
    document.cookie = 'cvo_locale=en; Path=/';
    deleteAnalyticsCookies();
    expect(document.cookie).not.toContain('_gcl_au');
    expect(document.cookie).toContain('cvo_locale=en');
  });
});
