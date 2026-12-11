import { describe, expect, it, vi } from 'vitest';

import { getAllPosts } from '@/lib/blog';

/**
 * Each blog route serves its own language's articles and nothing else.
 *
 * This exists because of a bug that reached production with a passing test beside it.
 * `blog-locale.test.ts` asserts that `getAllSlugs()` never hands a French slug to
 * `/blog/[slug]` — true, and irrelevant: that only governs *prerendering*. Next renders an
 * unknown slug on demand, `getPost()` resolves slugs across every language, and the English
 * route had no language check. So `/blog/photo-sur-cv` served the French article, marked
 * `index, follow`, with a canonical pointing at itself — a complete duplicate of
 * `/fr/blog/photo-sur-cv`, invisible because nothing linked to it.
 *
 * The lesson is in how these assertions are built: they call the route functions
 * themselves, with the other language's slugs, rather than inspecting a helper the route
 * happens to use. A test of the mechanism you *think* is responsible is how the first one
 * passed.
 */

vi.mock('next/navigation', () => ({
  notFound: () => {
    throw new Error('NOT_FOUND');
  },
}));

const english = await import('@/app/(marketing)/blog/[slug]/page');
const french = await import('@/app/fr/blog/[slug]/page');

const params = (slug: string) => ({ params: Promise.resolve({ slug }) });
const enPosts = getAllPosts('en');
const frPosts = getAllPosts('fr');

describe('blog routes', () => {
  it('has articles in both languages to cross-check', () => {
    expect(enPosts.length).toBeGreaterThan(0);
    expect(frPosts.length).toBeGreaterThan(0);
  });

  it.each(frPosts.map((post) => post.slug))('/blog/%s is not found', async (slug) => {
    await expect(english.default(params(slug))).rejects.toThrow('NOT_FOUND');
  });

  it.each(enPosts.map((post) => post.slug))('/fr/blog/%s is not found', async (slug) => {
    await expect(french.default(params(slug))).rejects.toThrow('NOT_FOUND');
  });

  it('marks a cross-language slug noindex rather than self-canonical', async () => {
    const enMeta = await english.generateMetadata(params(frPosts[0]!.slug));
    expect(enMeta.robots).toMatchObject({ index: false });

    const frMeta = await french.generateMetadata(params(enPosts[0]!.slug));
    expect(frMeta.robots).toMatchObject({ index: false });
  });

  it('still serves each route its own articles', async () => {
    await expect(english.default(params(enPosts[0]!.slug))).resolves.toBeTruthy();
    await expect(french.default(params(frPosts[0]!.slug))).resolves.toBeTruthy();

    const enMeta = await english.generateMetadata(params(enPosts[0]!.slug));
    expect(enMeta.robots).toMatchObject({ index: true });
  });
});
