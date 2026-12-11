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
import { DEFAULT_LOCALE, LOCALES, LOCALE_META } from '@/lib/i18n/locales';

/**
 * The blog, once it stopped being monolingual.
 *
 * Every assertion here guards a failure with no visible symptom on the page that causes
 * it. The listings are all language-scoped by default, and each place that forgets breaks
 * somewhere else:
 *
 *   - `getAllSlugs()` feeds `generateStaticParams`. Unscoped, every French article would
 *     also be prerendered at `/blog/<slug>`. (That is not the only way to get such a
 *     duplicate — on-demand rendering is the other, and it is what actually reached
 *     production; `blog-routes.test.ts` covers it by calling the routes.)
 *   - `getRelatedPosts` and `getAdjacentPosts` would offer a reader an article in another
 *     language as the next thing to read.
 *   - `blogPath` is what cards link to. It used to be a hardcoded `/blog/${slug}` inside
 *     `PostCard`, which would have sent every French card to a 404.
 */

/** The languages that actually have articles — the ones worth cross-checking. */
const WRITTEN = LOCALES.filter((locale) => getAllPosts(locale).length > 0);

describe('blog locales', () => {
  it('has articles in English, French and German', () => {
    // If this fails the rest is vacuous — every "only French" assertion passes on [].
    expect(WRITTEN).toEqual(expect.arrayContaining(['en', 'fr', 'de']));
  });

  it.each(WRITTEN)('keeps the %s listing to its own language', (locale) => {
    expect(getAllPosts(locale).every((post) => postLocale(post) === locale)).toBe(true);
  });

  it('defaults to English, so untagged articles are unaffected', () => {
    // The ten articles written before `locale` existed carry no field at all.
    expect(getAllPosts().some((post) => post.locale === undefined)).toBe(true);
    expect(getAllPosts().every((post) => postLocale(post) === DEFAULT_LOCALE)).toBe(true);
  });

  it.each(WRITTEN)('gives the %s route only its own slugs to prerender', (locale) => {
    const own = new Set(getAllPosts(locale).map((post) => post.slug));
    for (const slug of getAllSlugs(locale)) expect(own.has(slug), slug).toBe(true);
  });

  it.each(WRITTEN)('addresses %s articles under their own language root', (locale) => {
    for (const post of getAllPosts(locale)) {
      expect(blogPath(post)).toBe(`${blogRoot(locale)}/${post.slug}`);
    }
  });

  it('puts every root under its language prefix, each in a distinct place', () => {
    /*
     * Not "every root ends in /blog": German is \`/de/ratgeber\`, because Ratgeber is what
     * German readers search for. What matters is that a root belongs to its language's
     * part of the site and that no two languages share one.
     */
    for (const locale of LOCALES) {
      expect(blogRoot(locale).startsWith(`${LOCALE_META[locale].prefix}/`)).toBe(true);
    }
    expect(new Set(LOCALES.map(blogRoot)).size).toBe(LOCALES.length);
  });

  it.each(WRITTEN)('keeps related and adjacent %s articles in the same language', (locale) => {
    for (const post of getAllPosts(locale)) {
      for (const related of getRelatedPosts(post.slug, 3)) {
        expect(postLocale(related), `${post.slug} → ${related.slug}`).toBe(locale);
      }
      const { previous, next } = getAdjacentPosts(post.slug);
      for (const neighbour of [previous, next]) {
        if (neighbour) expect(postLocale(neighbour)).toBe(locale);
      }
    }
  });

  it.each(WRITTEN)('never lists an article in another language as %s "related"', (locale) => {
    const own = new Set(getAllPosts(locale).map((post) => post.slug));
    for (const post of getAllPosts(locale)) {
      for (const slug of post.related) {
        expect(own.has(slug), `${post.slug} lists ${slug}`).toBe(true);
      }
    }
  });
});
