'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import Script from 'next/script';

import { publicEnv } from '@/lib/env';
import { initFirebaseAnalytics } from '@/lib/firebase/client';
import {
  CONSENT_CHANGED_EVENT,
  deleteAnalyticsCookies,
  readConsent,
  subscribeConsent,
} from '@/lib/analytics/consent';
import { trackPageView } from '@/lib/analytics/events';

interface GtagWindow extends Window {
  gtag?: (...args: unknown[]) => void;
  dataLayer?: unknown[];
  __cvoGaConfigured?: string;
}

/**
 * Analytics bootstrap.
 *
 * Loads nothing unless a measurement id is configured **and** the visitor pressed Accept in
 * the consent banner (`lib/analytics/consent.ts`). Until then no Google script is fetched
 * and no analytics cookie is set. Accepting starts it on the spot, without a reload;
 * declining afterwards deletes its cookies and reloads the page to unload the script.
 */
export function Analytics() {
  const measurementId = publicEnv.gaMeasurementId;
  const adsId = publicEnv.googleAdsId;
  // One gtag.js serves both: it is loaded for whichever id exists, and `config` adds the other.
  const tagId = measurementId ?? adsId;
  const pathname = usePathname();
  const searchParams = useSearchParams();
  // The choice lives in a cookie the server never reads, so it is `null` until hydration.
  const granted = useSyncExternalStore(subscribeConsent, readConsent, () => null) === 'granted';

  // Declined: make sure nothing Google wrote before the reload is left behind.
  useEffect(() => {
    if (readConsent() === 'denied') deleteAnalyticsCookies();
  }, []);

  // Withdrawing consent: Google's script cannot be unloaded, so start from a clean page.
  useEffect(() => {
    const onChange = (event: Event) => {
      if ((event as CustomEvent<string>).detail === 'denied' && (window as GtagWindow).gtag) {
        window.location.reload();
      }
    };
    window.addEventListener(CONSENT_CHANGED_EVENT, onChange);
    return () => window.removeEventListener(CONSENT_CHANGED_EVENT, onChange);
  }, []);

  useEffect(() => {
    if (granted) void initFirebaseAnalytics();
  }, [granted]);

  /*
   * The gtag queue is set up here rather than in an inline script, so it exists before the
   * first page view below is recorded: events pushed to `dataLayer` wait there until
   * Google's script arrives.
   */
  useEffect(() => {
    if (!granted || !tagId) return;
    const win = window as GtagWindow;
    const key = [measurementId, adsId].join('|');
    if (win.__cvoGaConfigured === key) return;
    win.dataLayer = win.dataLayer ?? [];
    win.gtag = function gtag() {
      // gtag requires the `arguments` object itself, not an array copy.
      // eslint-disable-next-line prefer-rest-params
      win.dataLayer!.push(arguments);
    };
    /*
     * Conversion measurement only: no remarketing lists, no ad personalisation, as the
     * cookie policy promises. Consent Mode's `ad_personalization` is the switch Google's
     * Ads tag honours on every request (`npa=1`); the older setting alone still let its
     * first config hits through as personalised. Both must come before `js`/`config`.
     */
    win.gtag('consent', 'default', {
      ad_storage: 'granted',
      analytics_storage: 'granted',
      ad_user_data: 'granted',
      ad_personalization: 'denied',
    });
    win.gtag('set', { allow_ad_personalization_signals: false });
    win.gtag('js', new Date());
    if (measurementId) {
      win.gtag('config', measurementId, { send_page_view: false, anonymize_ip: true });
    }
    if (adsId) win.gtag('config', adsId, { allow_ad_personalization_signals: false });
    win.__cvoGaConfigured = key;
  }, [granted, tagId, measurementId, adsId]);

  useEffect(() => {
    if (!granted || !measurementId) return;
    const query = searchParams.toString();
    trackPageView(query ? `${pathname}?${query}` : pathname);
  }, [granted, measurementId, pathname, searchParams]);

  if (!granted || !tagId) return null;

  return (
    <Script
      src={`https://www.googletagmanager.com/gtag/js?id=${tagId}`}
      strategy="afterInteractive"
    />
  );
}
