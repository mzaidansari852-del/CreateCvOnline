import { describe, expect, it } from 'vitest';

import {
  blogPath,
  blogRoot,
  getAdjacentPosts,
  getAllPosts,
  getAllSlugs,
  getRelatedPosts,
  postLocale,
} from '@/lib/blog';
import { LOCALES } from '@/lib/i18n/locales';

/**
 * The blog, once it stopped being monolingual.
 *
 * Every assertion here guards a failure with no visible symptom on the page that causes
 * it. The listings are all language-scoped by default, and each place that forgets breaks
 * somewhere else:
 *
 *   - `getAllSlugs()` feeds `generateStaticParams`. Unscoped, every French article is
 *     *also* prerendered at `/blog/<slug>` — the whole French blog published a second
 *     time in English clothing, at URLs nothing links to and Google would treat as the
 *     canonical duplicate of the real one.
 *   - `getRelatedPosts` and `getAdjacentPosts` would offer a French reader an English
 *     article as the next thing to read.
 *   - `blogPath` is what cards link to. It used to be a hardcoded `/blog/${slug}` inside
 *     `PostCard`, which would have sent every French card to a 404.
 */

const french = getAllPosts('fr');
const english = getAllPosts();

describe('blog locales', () => {
  it('has articles in French', () => {
    // If this fails the rest is vacuous — every "only French" assertion passes on [].
    expect(french.length).toBeGreaterThan(0);
  });

  it('keeps each listing to its own language', () => {
    expect(french.every((post) => postLocale(post) === 'fr')).toBe(true);
    expect(english.every((post) => postLocale(post) === 'en')).toBe(true);
  });

  it('defaults to English, so untagged articles are unaffected', () => {
    // The ten articles written before `locale` existed carry no field at all.
    expect(english.some((post) => post.locale === undefined)).toBe(true);
  });

  it('never prerenders a French article under /blog', () => {
    const englishSlugs = new Set(getAllSlugs());
    for (const post of french) {
      expect(englishSlugs.has(post.slug), `${post.slug} leaked into /blog`).toBe(false);
    }
  });

  it('addresses an article under its own language root', () => {
    for (const post of french) expect(blogPath(post)).toBe(`/fr/blog/${post.slug}`);
    for (const post of english) expect(blogPath(post)).toBe(`/blog/${post.slug}`);
  });

  it('declares a root for every locale, so adding a language is a content change', () => {
    for (const locale of LOCALES) expect(blogRoot(locale)).toMatch(/^\/[a-z/]*blog$/);
  });

  it('keeps related and adjacent articles in the same language', () => {
    for (const post of french) {
      for (const related of getRelatedPosts(post.slug, 3)) {
        expect(postLocale(related), `${post.slug} → ${related.slug}`).toBe('fr');
      }
      const { previous, next } = getAdjacentPosts(post.slug);
      for (const neighbour of [previous, next]) {
        if (neighbour) expect(postLocale(neighbour)).toBe('fr');
      }
    }
  });

  it('does not point a French article at an English one in "related"', () => {
    const frenchSlugs = new Set(french.map((post) => post.slug));
    for (const post of french) {
      for (const slug of post.related) {
        expect(frenchSlugs.has(slug), `${post.slug} lists ${slug}`).toBe(true);
      }
    }
  });
});
