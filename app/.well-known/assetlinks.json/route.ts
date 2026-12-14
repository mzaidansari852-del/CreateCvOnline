/**
 * Digital Asset Links: proves to Android that the CreateCVOnline app and this website have
 * the same owner, so the app (a Trusted Web Activity) opens the site full-screen with no
 * browser address bar. Without it the app still works, but shows Chrome's URL bar.
 *
 * Configure with environment variables (Vercel → Settings → Environment Variables):
 *   ANDROID_APP_PACKAGE          defaults to com.createcvonline.app
 *   ANDROID_APP_SHA256_CERTS     comma-separated SHA-256 signing-certificate fingerprints,
 *                                e.g. the "App signing key" one from Play Console → Setup →
 *                                App integrity, plus your upload key's for testing.
 */
export const dynamic = 'force-dynamic';

export function GET(): Response {
  const packageName = process.env.ANDROID_APP_PACKAGE?.trim() || 'com.createcvonline.app';
  const fingerprints = (process.env.ANDROID_APP_SHA256_CERTS ?? '')
    .split(',')
    .map((value) => value.trim().toUpperCase())
    .filter(Boolean);

  const body = fingerprints.length
    ? [
        {
          relation: ['delegate_permission/common.handle_all_urls'],
          target: {
            namespace: 'android_app',
            package_name: packageName,
            sha256_cert_fingerprints: fingerprints,
          },
        },
      ]
    : [];

  return Response.json(body, {
    headers: { 'Cache-Control': 'public, max-age=3600' },
  });
}
