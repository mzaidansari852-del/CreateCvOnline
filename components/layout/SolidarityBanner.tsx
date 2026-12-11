'use client';

import { usePathname } from 'next/navigation';

import { localeOf, type Locale } from '@/lib/i18n/locales';

/**
 * A solidarity bar at the top of every page.
 *
 * ## Why it is a client component
 *
 * It is mounted once, in the root layout, so that "every page" needs one line rather than
 * an edit to each of the nine layouts — and so a page added later is covered without anyone
 * remembering. The root layout cannot know the locale (`HtmlLang` carries the long version
 * of why), but a client component underneath it can read the path, and `usePathname()`
 * resolves during prerender, so the correct language is in the served HTML rather than
 * swapped in after hydration.
 *
 * Crucially it reads the *path*, not a cookie. A cookie read anywhere in the root layout
 * opts every route out of static rendering — the failure documented at length in
 * `app/layout.tsx`, which was invisible locally and cost ~650KB per request in production.
 * Nothing here touches the session.
 *
 * ## Why two routes are excluded
 *
 * `/print/[id]` and `/template-preview/[slug]` are not pages. They are render targets: the
 * first is what the PDF exporter drives Chromium through, the second is what
 * `scripts/generate-previews.mjs` screenshots. Both are documented in their own files as
 * deliberately bare. A bar at the top of either one would be baked into every exported PDF
 * and into all 56 template thumbnails — a banner printed onto a user's CV, which is not
 * what a banner on the site means.
 *
 * `print:hidden` covers the same ground for the browser's own print path, so using Ctrl+P
 * on any page leaves it out too.
 *
 * ## Why the copy lives here
 *
 * Four words in four languages, used by nothing else. `OfferBanner` sets the precedent and
 * the reasoning holds: threading them through the shared copy modules would mean four files
 * edited to change one line of a banner.
 */

const MESSAGE: Record<Locale, string> = {
  en: 'Free Palestine',
  fr: 'Palestine libre',
  de: 'Freies Palästina',
  nl: 'Vrij Palestina',
};

/**
 * Route prefixes that render a document rather than a page.
 *
 * Kept as one list so the decision is in one place: adding a future render target here is
 * the whole change.
 */
const RENDER_TARGETS = ['/print', '/template-preview'];

/**
 * The flag, drawn rather than fetched.
 *
 * Inline SVG so it costs no request, stays sharp at any density and cannot 404 the way a
 * file in `public/` can once someone reorganises it. Proportions are the real ones: 2:1,
 * three equal bands, and a hoist triangle spanning exactly one third of the length.
 */
function PalestinianFlag() {
  return (
    <svg
      viewBox="0 0 36 18"
      className="h-3.5 w-7 shrink-0 rounded-[2px] ring-1 ring-white/25"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="36" height="6" y="0" fill="#000000" />
      <rect width="36" height="6" y="6" fill="#ffffff" />
      <rect width="36" height="6" y="12" fill="#007a3d" />
      <polygon points="0,0 12,9 0,18" fill="#ce1126" />
    </svg>
  );
}

export function SolidarityBanner() {
  const pathname = usePathname() ?? '/';

  const isRenderTarget = RENDER_TARGETS.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
  if (isRenderTarget) return null;

  return (
    <div className="bg-ink-950 text-white print:hidden">
      <p className="mx-auto flex max-w-6xl items-center justify-center gap-2.5 px-5 py-2 text-center">
        <PalestinianFlag />
        <span className="text-[12.5px] font-semibold tracking-[0.02em]">
          {MESSAGE[localeOf(pathname)]}
        </span>
      </p>
    </div>
  );
}
