'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import {
  CONSENT_OPEN_EVENT,
  analyticsConfigured,
  openConsentSettings,
  readConsent,
  subscribeConsent,
  writeConsent,
} from '@/lib/analytics/consent';
import { LOCALES, localeOf, type Locale } from '@/lib/i18n/locales';
import { LOCALE_COOKIE } from '@/lib/i18n/resolve';

/**
 * The cookie consent banner. See `lib/analytics/consent.ts` for the rules it implements.
 *
 * Mounted in the root layout, outside any `LocaleProvider`, so it carries its own four
 * translations and works out the language itself: from the URL on translated pages, from
 * the language cookie on shared ones (dashboard, sign-in), English otherwise.
 *
 * "Accept" and "Decline" are the same size and weight on purpose: refusing must be as easy
 * as accepting.
 */

const COPY: Record<
  Locale,
  { title: string; body: string; accept: string; decline: string; policy: string; href: string }
> = {
  en: {
    title: 'Cookies',
    body: 'We use Google Analytics to count visits and see which pages help people most, and Google Ads to measure which of our ads bring sign-ups. Their cookies are only set if you accept. Your CV content is never sent.',
    accept: 'Accept',
    decline: 'Decline',
    policy: 'Cookie policy',
    href: '/cookies',
  },
  fr: {
    title: 'Cookies',
    body: 'Nous utilisons Google Analytics pour compter les visites et voir quelles pages vous aident le plus, et Google Ads pour mesurer quelles publicités amènent des inscriptions. Leurs cookies ne sont déposés que si vous acceptez. Le contenu de vos CV n’est jamais transmis.',
    accept: 'Accepter',
    decline: 'Refuser',
    policy: 'Politique cookies',
    href: '/fr/cookies',
  },
  de: {
    title: 'Cookies',
    body: 'Wir nutzen Google Analytics, um Besuche zu zählen und zu sehen, welche Seiten am meisten helfen, und Google Ads, um zu messen, welche Anzeigen zu Registrierungen führen. Die Cookies werden nur gesetzt, wenn Sie zustimmen. Inhalte Ihrer Lebensläufe werden nie übermittelt.',
    accept: 'Akzeptieren',
    decline: 'Ablehnen',
    policy: 'Cookie-Richtlinie',
    href: '/de/cookies',
  },
  nl: {
    title: 'Cookies',
    body: 'We gebruiken Google Analytics om bezoeken te tellen en te zien welke pagina’s het meest helpen, en Google Ads om te meten welke advertenties aanmeldingen opleveren. De cookies worden alleen geplaatst als je akkoord gaat. De inhoud van je cv’s wordt nooit verstuurd.',
    accept: 'Accepteren',
    decline: 'Weigeren',
    policy: 'Cookiebeleid',
    href: '/nl/cookies',
  },
};

/** Pages rendered for machines (PDF export, template thumbnails) never show the banner. */
const NO_BANNER_PREFIXES = ['/print', '/template-preview'];

function bannerLocale(pathname: string): Locale {
  const fromPath = localeOf(pathname);
  if (fromPath !== 'en') return fromPath;
  const match = document.cookie.match(new RegExp(`(?:^|; )${LOCALE_COOKIE}=([^;]*)`));
  const fromCookie = match?.[1] as Locale | undefined;
  return fromCookie && (LOCALES as readonly string[]).includes(fromCookie) ? fromCookie : 'en';
}

const noop = () => () => undefined;

export function ConsentBanner() {
  const pathname = usePathname();
  // The choice and the language live in cookies the server never reads: `null` / `en` there,
  // the real values after hydration — so the banner never flashes for someone who answered.
  const consent = useSyncExternalStore(subscribeConsent, readConsent, () => null);
  const locale = useSyncExternalStore(
    noop,
    () => bannerLocale(pathname),
    (): Locale => 'en',
  );
  /** Reopened from "Cookie settings" after a choice was made. */
  const [reopened, setReopened] = useState(false);

  useEffect(() => {
    const reopen = () => setReopened(true);
    window.addEventListener(CONSENT_OPEN_EVENT, reopen);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, reopen);
  }, []);

  const open = analyticsConfigured() && (consent === null || reopened);

  if (!open || NO_BANNER_PREFIXES.some((prefix) => pathname.startsWith(prefix))) return null;

  const text = COPY[locale];
  const choose = (value: 'granted' | 'denied') => {
    writeConsent(value);
    setReopened(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="consent-title"
      lang={locale}
      data-testid="consent-banner"
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-xl rounded-xl border border-ink-200 bg-white p-4 shadow-lg sm:inset-x-6 sm:bottom-6"
    >
      <p id="consent-title" className="text-sm font-bold text-ink-950">
        {text.title}
      </p>
      <p className="mt-1 text-[13px] leading-relaxed text-ink-600">
        {text.body}{' '}
        <Link href={text.href} className="font-medium text-brand-700 underline underline-offset-2">
          {text.policy}
        </Link>
      </p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => choose('denied')}
          className="h-10 rounded-lg border border-ink-300 bg-white text-sm font-semibold text-ink-900 hover:bg-ink-50"
        >
          {text.decline}
        </button>
        <button
          type="button"
          onClick={() => choose('granted')}
          className="h-10 rounded-lg border border-ink-300 bg-white text-sm font-semibold text-ink-900 hover:bg-ink-50"
        >
          {text.accept}
        </button>
      </div>
    </div>
  );
}

/** "Cookie settings": reopens the banner so a choice can be changed at any time. */
export function CookieSettingsButton({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  // Nothing to choose when analytics is not configured.
  if (!analyticsConfigured()) return null;
  return (
    <button
      type="button"
      onClick={openConsentSettings}
      className={className ?? 'font-medium text-brand-700 underline underline-offset-2'}
    >
      {label}
    </button>
  );
}
