/**
 * Analytics consent.
 *
 * Google Analytics (and Firebase Analytics, which is the same thing underneath) sets
 * cookies that identify a browser. Under the EU ePrivacy rules — and the French, German and
 * Dutch laws that implement them — that needs the visitor's prior consent. So analytics is
 * **off until the visitor presses Accept** in the consent banner: no script is loaded, no
 * cookie is set, nothing is sent. "Decline" is one click, as easy as "Accept", and either
 * choice can be changed later from the cookie policy page or the footer.
 *
 * The choice is stored in a first-party cookie, `cvo_consent`, holding `granted` or
 * `denied` and nothing else. It lasts 6 months, after which the banner asks again — the
 * duration the French regulator (CNIL) recommends for a consent choice.
 *
 * When analytics is not configured at all (no measurement id), there is nothing to consent
 * to and the banner never shows.
 */

import { publicEnv } from '@/lib/env';

export type AnalyticsConsent = 'granted' | 'denied';

export const CONSENT_COOKIE = 'cvo_consent';
export const CONSENT_MAX_AGE = 60 * 60 * 24 * 182;
/** Fired on `window` after the choice changes. */
export const CONSENT_CHANGED_EVENT = 'cvo:consent-changed';
/** Fired on `window` to reopen the banner, from "Cookie settings". */
export const CONSENT_OPEN_EVENT = 'cvo:consent-open';

/** Whether any analytics is configured — the only case where consent is needed. */
export function analyticsConfigured(): boolean {
  return Boolean(
    publicEnv.gaMeasurementId || publicEnv.googleAdsId || publicEnv.firebase.measurementId,
  );
}

export function readConsent(): AnalyticsConsent | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(new RegExp(`(?:^|; )${CONSENT_COOKIE}=([^;]*)`));
  const value = match?.[1];
  return value === 'granted' || value === 'denied' ? value : null;
}

export function hasAnalyticsConsent(): boolean {
  return readConsent() === 'granted';
}

export function writeConsent(value: AnalyticsConsent): void {
  if (typeof document === 'undefined') return;
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${CONSENT_COOKIE}=${value}; Max-Age=${CONSENT_MAX_AGE}; Path=/; SameSite=Lax${secure}`;
  if (value === 'denied') deleteAnalyticsCookies();
  window.dispatchEvent(new CustomEvent(CONSENT_CHANGED_EVENT, { detail: value }));
}

export function openConsentSettings(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new Event(CONSENT_OPEN_EVENT));
}

/**
 * Removes Google Analytics' cookies after a "Decline", so withdrawing consent also undoes
 * what was set while it was given. GA writes them on the registrable domain
 * (`.createcvonline.com`), so each is expired on every parent of the current host.
 *
 * Also called on every page load while the choice is "denied": Google's script can rewrite
 * its session cookie in the moment between the Decline click and the reload that unloads
 * it, and that leftover is removed on the next page.
 */
export function deleteAnalyticsCookies(): void {
  if (typeof document === 'undefined') return;
  const names = document.cookie
    .split('; ')
    .map((pair) => pair.split('=')[0] ?? '')
    .filter(
      (name) =>
        name === '_ga' || name.startsWith('_ga_') || name === '_gid' || name.startsWith('_gcl_'),
    );
  const parts = window.location.hostname.split('.');
  const domains = [''];
  for (let i = 0; i < parts.length - 1; i += 1) domains.push(`; Domain=.${parts.slice(i).join('.')}`);
  for (const name of names) {
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; Path=/${domain}`;
    }
  }
}

/**
 * For `useSyncExternalStore`: re-read the choice whenever it changes in this tab.
 * The server has no choice to read, so components get `null` there.
 */
export function subscribeConsent(onChange: () => void): () => void {
  window.addEventListener(CONSENT_CHANGED_EVENT, onChange);
  return () => window.removeEventListener(CONSENT_CHANGED_EVENT, onChange);
}
