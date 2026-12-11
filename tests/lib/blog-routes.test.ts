import { describe, expect, it, vi } from 'vitest';

import { getAllPosts } from '@/lib/blog';
import type { Locale } from '@/lib/i18n/locales';

/**
 * Each blog route serves its own language's articles and nothing else.
 *
 * This exists because of a bug that reached production with a passing test beside it.
 * `blog-locale.test.ts` asserted that `getAllSlugs()` never hands a French slug to
 * `/blog/[slug]` — true, and irrelevant: that only governs *prerendering*. Next renders an
 * unknown slug on demand, `getPost()` resolves slugs across every language, and the English
 * route had no language check. So `/blog/photo-sur-cv` served the French article, marked
 * `index, follow`, with a canonical pointing at itself — a complete duplicate of
 * `/fr/blog/photo-sur-cv`, invisible because nothing linked to it.
 *
 * The lesson is in how these assertions are built: they call the route functions
 * themselves, with every other language's slugs, rather than inspecting a helper the route
 * happens to use. A test of the mechanism you *think* is responsible is how the first one
 * passed. This version was confirmed to fail on exactly that bug with the guard removed.
 */

vi.mock('next/navigation', () => ({
  notFound: () => {
    throw new Error('NOT_FOUND');
  },
}));

type Route = {
  default: (props: { params: Promise<{ slug: string }> }) => Promise<unknown>;
  generateMetadata: (props: { params: Promise<{ slug: string }> }) => Promise<{
    robots?: unknown;
  }>;
};

const ROUTES: Record<'en' | 'fr' | 'de', Route> = {
  en: await import('@/app/(marketing)/blog/[slug]/page'),
  fr: await import('@/app/fr/blog/[slug]/page'),
  de: await import('@/app/de/ratgeber/[slug]/page'),
};
const LANGS = Object.keys(ROUTES) as ('en' | 'fr' | 'de')[];

const params = (slug: string) => ({ params: Promise.resolve({ slug }) });
const slugsIn = (locale: Locale) => getAllPosts(locale).map((post) => post.slug);

/** Every (route, foreign slug) pair: each route asked for every other language's articles. */
const CROSSINGS = LANGS.flatMap((route) =>
  LANGS.filter((other) => other !== route).flatMap((other) =>
    slugsIn(other).map((slug) => [route, other, slug] as const),
  ),
);

describe('blog routes', () => {
  it('has articles in every routed language to cross-check', () => {
    for (const locale of LANGS) expect(slugsIn(locale).length, locale).toBeGreaterThan(0);
  });

  it.each(CROSSINGS)('the %s route refuses a %s slug: %s', async (route, _other, slug) => {
    await expect(ROUTES[route].default(params(slug))).rejects.toThrow('NOT_FOUND');
  });

  it.each(CROSSINGS)('the %s route marks a %s slug noindex: %s', async (route, _other, slug) => {
    const meta = await ROUTES[route].generateMetadata(params(slug));
    expect(meta.robots).toMatchObject({ index: false });
  });

  it.each(LANGS)('the %s route still serves its own articles, indexable', async (locale) => {
    for (const slug of slugsIn(locale)) {
      await expect(ROUTES[locale].default(params(slug))).resolves.toBeTruthy();
      const meta = await ROUTES[locale].generateMetadata(params(slug));
      expect(meta.robots, slug).toMatchObject({ index: true });
    }
  });
});
