import { beforeEach, describe, expect, it, vi } from 'vitest';

import {
  CONSENT_CHANGED_EVENT,
  deleteAnalyticsCookies,
  hasAnalyticsConsent,
  readConsent,
  writeConsent,
} from '@/lib/analytics/consent';

/**
 * Analytics may only run after the visitor presses Accept (EU ePrivacy rules), and
 * declining must undo what accepting set. These are the rules the banner relies on.
 */

function clearCookies(): void {
  for (const pair of document.cookie.split('; ')) {
    const name = pair.split('=')[0];
    if (name) document.cookie = `${name}=; Max-Age=0; Path=/`;
  }
}

describe('analytics consent', () => {
  beforeEach(clearCookies);

  it('has no choice, and so no consent, until the visitor answers', () => {
    expect(readConsent()).toBeNull();
    expect(hasAnalyticsConsent()).toBe(false);
  });

  it('remembers Accept and Decline', () => {
    writeConsent('granted');
    expect(readConsent()).toBe('granted');
    expect(hasAnalyticsConsent()).toBe(true);
    writeConsent('denied');
    expect(readConsent()).toBe('denied');
    expect(hasAnalyticsConsent()).toBe(false);
  });

  it('ignores a tampered value', () => {
    document.cookie = 'cvo_consent=yes-please; Path=/';
    expect(readConsent()).toBeNull();
  });

  it('tells the page when the choice changes', () => {
    const listener = vi.fn();
    window.addEventListener(CONSENT_CHANGED_EVENT, listener);
    writeConsent('granted');
    window.removeEventListener(CONSENT_CHANGED_EVENT, listener);
    expect((listener.mock.calls[0]?.[0] as CustomEvent).detail).toBe('granted');
  });

  it('deletes Google Analytics cookies on Decline, and only those', () => {
    document.cookie = '_ga=GA1.1.123; Path=/';
    document.cookie = '_ga_ABC123=GS2.1.s1; Path=/';
    document.cookie = 'cvo_locale=fr; Path=/';
    writeConsent('denied');
    expect(document.cookie).not.toMatch(/_ga/);
    expect(document.cookie).toContain('cvo_locale=fr');
  });

  it('can clean up a leftover GA cookie on a later page', () => {
    document.cookie = '_ga_ABC123=GS2.1.s2; Path=/';
    deleteAnalyticsCookies();
    expect(document.cookie).not.toMatch(/_ga/);
  });
});
