/**
 * "App shell" mode: the site opened inside the Android app (a Trusted Web Activity).
 *
 * Google Play's payments policy does not let an app steer users to buy digital features
 * outside Google Play Billing. The Android app therefore sells nothing: inside it, every
 * pricing page, checkout page, upgrade card and "see plans" button is hidden or redirected.
 * People who bought Pro on the website still get Pro in the app — entitlements are read
 * from the account, not from where it was bought.
 *
 * How the app is recognised: the Android app launches `/?app=android`. The proxy turns that
 * into a cookie, so every later page in the same app session knows, and a tiny inline
 * script in the root layout copies the cookie onto `<html data-app-shell>` before paint,
 * which `globals.css` uses to hide purchase links on statically rendered pages.
 *
 * The cookie is a UX switch, not a security boundary: clearing it only shows the
 * purchase UI the website shows anyway.
 */

export const APP_SHELL_PARAM = 'app';
export const APP_SHELL_COOKIE = 'app_shell';
export const APP_SHELL_VALUE = 'android';
export const APP_SHELL_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

/** Where the app goes instead of a purchase page. */
export const APP_SHELL_HOME = '/dashboard';

/** Page paths that sell something, in every language. */
const PURCHASE_PAGE_PREFIXES = ['/pricing', '/fr/tarifs', '/de/preise', '/nl/prijzen', '/payment'];

/** API routes that start a purchase. */
const PURCHASE_API_PATTERN = /^\/api\/payments\/[^/]+\/create-checkout(\/|$)/;

function matchesPrefix(pathname: string, prefix: string): boolean {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

export function isPurchasePage(pathname: string): boolean {
  return PURCHASE_PAGE_PREFIXES.some((prefix) => matchesPrefix(pathname, prefix));
}

export function isPurchaseApi(pathname: string): boolean {
  return PURCHASE_API_PATTERN.test(pathname);
}

/** Client-side check, for components that act on click. */
export function inAppShell(): boolean {
  return (
    typeof document !== 'undefined' &&
    document.documentElement.dataset.appShell === APP_SHELL_VALUE
  );
}

/**
 * Runs inline in `<head>`, before first paint, so purchase links never flash on screen.
 * Plain ES5 on purpose: it is not transpiled.
 */
export const APP_SHELL_BOOT_SCRIPT =
  `(function(){try{var m=document.cookie.match(/(?:^|; )${APP_SHELL_COOKIE}=([^;]*)/);` +
  `var p=new URLSearchParams(location.search).get('${APP_SHELL_PARAM}');` +
  `if((m&&m[1]==='${APP_SHELL_VALUE}')||p==='${APP_SHELL_VALUE}')` +
  `document.documentElement.setAttribute('data-app-shell','${APP_SHELL_VALUE}');}catch(e){}})();`;
