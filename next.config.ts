import type { NextConfig } from 'next';

/**
 * Content Security Policy.
 *
 * The policy is intentionally explicit: every third-party origin the app talks to
 * (Firebase, Google Analytics, Google Fonts) is listed here and nowhere else.
 *
 * ## No payment origins at all, and why that is correct
 *
 * There used to be a `https://*.paddle.com` wildcard in five directives, because Paddle's
 * overlay rendered a card form *inside this page* out of several subdomains — `cdn.` for
 * the script, `buy.` for the frame, `checkout-service.` for the XHR, each with a
 * `sandbox-` twin.
 *
 * Polar hosts its checkout on its own site and the customer is redirected there, so no
 * Polar code ever runs in this origin: no script to fetch, no iframe to render, no XHR to
 * allow. Top-level navigation is not restricted by any directive here — `form-action`
 * covers form submissions, and this navigates via `location.assign` — so the redirect
 * needs no grant either.
 *
 * That makes the removal the point rather than a side effect. A policy that still named a
 * gateway nobody uses would be a standing permission for a third party to run scripts on
 * the checkout: quiet, harmless-looking, and exactly the kind of thing that survives for
 * years because nothing fails. PayPal's origins were removed on the same reasoning; these
 * follow.
 *
 * If a future change ever embeds the checkout in-page instead of redirecting, the
 * provider's origins have to come back here — `tests/lib/csp.test.ts` is where that is
 * asserted.
 *
 * `'unsafe-inline'` is required in `script-src` because the public marketing pages are
 * statically pre-rendered and Next.js emits inline bootstrap scripts for them. A stricter
 * nonce-based policy would force every page into dynamic rendering, which would defeat the
 * performance goals of the marketing site. Moving to a nonce-based policy means opting
 * every page into dynamic rendering, which is a trade this site has not made.
 */
/**
 * Google Ads conversion measurement (gtag.js with an `AW-` id), as Google documents its
 * origins for a Content Security Policy. Its requests go to google.com and doubleclick, and
 * the conversion pixel is also sent to the visitor's country Google domain, so the
 * countries the site advertises in are listed. These only ever load after cookie consent.
 */
const GOOGLE_ADS_COUNTRY_DOMAINS = [
  'https://www.google.co.ma',
  'https://www.google.fr',
  'https://www.google.be',
  'https://www.google.de',
  'https://www.google.nl',
].join(' ');
const GOOGLE_ADS_ORIGINS = {
  script: 'https://www.googleadservices.com https://googleads.g.doubleclick.net https://www.google.com',
  img: `https://www.googletagmanager.com https://googleads.g.doubleclick.net https://ad.doubleclick.net https://www.googleadservices.com https://www.google.com https://google.com ${GOOGLE_ADS_COUNTRY_DOMAINS}`,
  connect: `https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://googleads.g.doubleclick.net https://ad.doubleclick.net https://www.googleadservices.com https://pagead2.googlesyndication.com https://www.google.com https://google.com ${GOOGLE_ADS_COUNTRY_DOMAINS}`,
  frame: 'https://td.doubleclick.net https://www.googletagmanager.com',
};

export const csp = [
  `default-src 'self'`,
  `base-uri 'self'`,
  `object-src 'none'`,
  `frame-ancestors 'none'`,
  `form-action 'self'`,
  `script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://apis.google.com https://*.firebaseapp.com ${GOOGLE_ADS_ORIGINS.script}`,
  `style-src 'self' 'unsafe-inline' https://fonts.googleapis.com`,
  `font-src 'self' data: https://fonts.gstatic.com`,
  `img-src 'self' data: blob: https://*.googleusercontent.com https://firebasestorage.googleapis.com https://www.google-analytics.com ${GOOGLE_ADS_ORIGINS.img}`,
  `connect-src 'self' https://*.googleapis.com https://*.firebaseio.com https://*.firebase.com wss://*.firebaseio.com https://securetoken.googleapis.com https://identitytoolkit.googleapis.com https://firebasestorage.googleapis.com https://www.google-analytics.com ${GOOGLE_ADS_ORIGINS.connect}`,
  `frame-src 'self' https://*.firebaseapp.com https://accounts.google.com ${GOOGLE_ADS_ORIGINS.frame}`,
  `worker-src 'self' blob:`,
  `manifest-src 'self'`,
  `upgrade-insecure-requests`,
].join('; ');

/**
 * The checkout page, and only the checkout page, also allows PayPal.
 *
 * The redirect checkout loaded nothing of PayPal's, which is what the section above
 * describes. The checkout now also shows PayPal's own buttons (its JavaScript SDK), so that
 * "Pay with card" opens PayPal's card form inside the page instead of a PayPal page where
 * the card option sits in a drop-down. That needs PayPal's script, frames and API calls —
 * on `/payment/checkout`. Every other route keeps the policy above, with no payment origin
 * at all, so the grant cannot quietly spread to pages that never take a payment.
 *
 * Origins as PayPal documents them for its JavaScript SDK. `*.paypal.com` covers
 * `www.paypal.com` (script, card-form frame) and `www.sandbox.paypal.com`;
 * `*.paypalobjects.com` serves its images and some assets.
 */
export const PAYPAL_CHECKOUT_ORIGINS: Record<string, string> = {
  'script-src': 'https://*.paypal.com https://*.paypalobjects.com',
  'frame-src': 'https://*.paypal.com',
  'connect-src': 'https://*.paypal.com https://*.paypalobjects.com',
  'img-src': 'https://*.paypal.com https://*.paypalobjects.com',
};

export const checkoutCsp = csp
  .split('; ')
  .map((directive) => {
    const extra = PAYPAL_CHECKOUT_ORIGINS[directive.split(' ')[0] ?? ''];
    return extra ? `${directive} ${extra}` : directive;
  })
  .join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), browsing-topics=(), interest-cohort=()',
  },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin-allow-popups' },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,

  // These packages must not be bundled by the server compiler — they load native
  // binaries (firebase-admin gRPC, the headless Chromium used for PDF export).
  serverExternalPackages: ['firebase-admin', 'puppeteer-core', '@sparticuz/chromium'],

  /*
   * Ship Chromium's payload with the function that launches it.
   *
   * `serverExternalPackages` stops the compiler bundling the package; it does not decide
   * what gets *deployed*. Next traces a function's dependencies by following `import` and
   * `require`, and `@sparticuz/chromium` does not require its binaries — it decompresses
   * `bin/chromium.br` from disk at run time, by path. Nothing in the module graph mentions
   * those files, so tracing leaves them behind and the deployed function contains the
   * library without the browser: `executablePath()` finds nothing, and PDF export fails at
   * the moment a customer presses Download, having built fine.
   *
   * Vercel raised the function size limit to 5 GB on 30 June 2026, so including the ~68 MB
   * of Brotli payload is no longer the trade-off it once was — `@sparticuz/chromium-min`
   * plus a remotely-hosted pack exists for the old 250 MB ceiling and is not needed here.
   */
  outputFileTracingIncludes: {
    'app/api/cvs/**': ['./node_modules/@sparticuz/chromium/bin/**'],
  },

  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: 'firebasestorage.googleapis.com' },
      { protocol: 'https', hostname: 'lh3.googleusercontent.com' },
      { protocol: 'https', hostname: 'storage.googleapis.com' },
    ],
  },

  experimental: {
    optimizePackageImports: ['lucide-react'],
  },

  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
      {
        // Must come after the rule above: for the same header key, the later rule wins.
        source: '/payment/checkout',
        headers: [{ key: 'Content-Security-Policy', value: checkoutCsp }],
      },
      {
        // Static template thumbnails are immutable and content-addressed by slug.
        source: '/template-previews/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },

  async redirects() {
    return [
      { source: '/signup', destination: '/register', permanent: true },
      { source: '/sign-in', destination: '/login', permanent: true },
      { source: '/sign-up', destination: '/register', permanent: true },
      // Common alternate spellings that would otherwise 404. Note that
      // `/resume-templates`, `/cv-templates` and the other keyword paths are real
      // pages, not redirects — redirecting them away would throw away the ranking
      // they exist to earn.
      { source: '/cv-template', destination: '/cv-templates', permanent: true },
      { source: '/resume-template', destination: '/resume-templates', permanent: true },
      { source: '/curriculum-vitae', destination: '/professional-cv', permanent: true },
      // `/templates?category=…` is consolidated in `proxy.ts` instead: a `redirects()` rule
      // forwards the unconsumed query onto the destination, which recreates the second
      // address the redirect exists to remove.
    ];
  },
};

export default nextConfig;
