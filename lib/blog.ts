import { BLOG_POSTS } from '@/content/blog';
import { DEFAULT_LOCALE, type Locale } from '@/lib/i18n/locales';
import {
  categorySlug,
  countWords,
  estimateReadingMinutes,
  headingId,
  stripInlineMarkup,
} from '@/lib/blog-text';
import type { BlogBlock, BlogPost } from '@/types/blog';

/**
 * The blog's read API.
 *
 * Everything the app knows about articles comes through here rather than from
 * `content/blog` directly, for two reasons: reading time is *derived* from the body
 * instead of being typed by hand into every article, and the category/related/adjacent
 * lookups are computed once per collection rather than on every render.
 */

export {
  blockText,
  categorySlug,
  countWords,
  estimateReadingMinutes,
  headingId,
  stripInlineMarkup,
} from '@/lib/blog-text';

export function getPostWordCount(post: BlogPost): number {
  return countWords(post.body);
}

/* -------------------------------------------------------------------------- */
/* Addresses                                                                   */
/* -------------------------------------------------------------------------- */

/**
 * The language an article is written in; absent means English.
 *
 * Every listing below is scoped to one language. A French reader on `/fr/blog` seeing an
 * English article in the list, or offered one as "related reading", is the obvious
 * failure — but the quieter one is `getAllSlugs()`, which feeds `generateStaticParams`:
 * unscoped, it would prerender every French article under `/blog/` too, publishing the
 * whole blog a second time at URLs nothing links to.
 */
export function postLocale(post: BlogPost): Locale {
  return post.locale ?? DEFAULT_LOCALE;
}

/**
 * Where each language's blog lives.
 *
 * German uses its own word: `/de/ratgeber`, because Ratgeber is what German readers search
 * for when they want advice, and a path that carries the search term is the rule
 * `lib/i18n/locales.ts` applies to every localised page. French readers do say "blog".
 *
 * Dutch has no articles yet and therefore no route; its entry is here so that adding the
 * first one is a content change rather than a hunt through the components for a hardcoded
 * `/blog/`. `blogPath()` only ever returns a path for a language that has an article in it.
 */
const BLOG_ROOT: Record<Locale, string> = {
  en: '/blog',
  fr: '/fr/blog',
  de: '/de/ratgeber',
  nl: '/nl/blog',
};

/** The languages that have a blog route. Articles written in the admin pick one of these. */
export const BLOG_LOCALES = ['en', 'fr', 'de'] as const satisfies readonly Locale[];

/** The index page for one language's blog. */
export function blogRoot(locale: Locale): string {
  return BLOG_ROOT[locale];
}

/**
 * The address of an article, read off the article itself.
 *
 * Cards, related-post lists and structured data all call this rather than writing
 * `/blog/${slug}`, so a French article cannot be linked at an English URL by a component
 * that had no idea other languages existed — which is exactly what `PostCard` did before
 * the blog had more than one.
 */
export function blogPath(post: BlogPost): string {
  return `${BLOG_ROOT[postLocale(post)]}/${post.slug}`;
}

export interface BlogCategory {
  /** Display name exactly as written in the article. */
  name: string;
  /** URL-safe form used in `?category=…`. */
  slug: string;
  count: number;
}

export interface AdjacentPosts {
  /** The article published immediately *before* this one. */
  previous: BlogPost | undefined;
  /** The article published immediately *after* this one. */
  next: BlogPost | undefined;
}

/* -------------------------------------------------------------------------- */
/* The collection                                                              */
/* -------------------------------------------------------------------------- */

/**
 * Newest first, with the slug as a stable tie-breaker so the order never depends on
 * which source an article came from.
 */
export function sortPosts(posts: BlogPost[]): BlogPost[] {
  return [...posts].sort((a, b) => {
    const byDate = b.publishedAt.localeCompare(a.publishedAt);
    return byDate !== 0 ? byDate : a.slug.localeCompare(b.slug);
  });
}

/**
 * Every lookup the pages need, over one set of articles.
 *
 * The blog has two sources: the articles bundled in `content/blog` and the ones written in
 * the admin console and stored in Firestore. `lib/blog-live.ts` merges them and builds one
 * of these per request; the module-level functions below are the same lookups over the
 * bundled articles alone, kept for callers that must stay synchronous.
 *
 * The lookups are computed once per collection rather than on every call.
 */
export interface Blog {
  getAllPosts(locale?: Locale): BlogPost[];
  getPost(slug: string): BlogPost | undefined;
  getScheduledPosts(): BlogPost[];
  getAllSlugs(locale?: Locale): string[];
  getAllCategories(locale?: Locale): BlogCategory[];
  getPostsByCategory(category: string, locale?: Locale): BlogPost[];
  resolveCategory(value: string | undefined, locale?: Locale): BlogCategory | undefined;
  getRelatedPosts(slug: string, limit?: number): BlogPost[];
  getAdjacentPosts(slug: string): AdjacentPosts;
}

export function createBlog(source: BlogPost[]): Blog {
  /** Sorted newest-first, with reading time filled in from the body. */
  const posts: BlogPost[] = sortPosts(source).map((post) => ({
    ...post,
    readingMinutes: estimateReadingMinutes(post.body),
  }));

  const bySlug = new Map(posts.map((post) => [post.slug, post]));

  /** Posts grouped by language, each group still newest-first. */
  const byLocale: Record<Locale, BlogPost[]> = { en: [], fr: [], de: [], nl: [] };
  for (const post of posts) byLocale[postLocale(post)].push(post);

  /** The articles written in one language. Not a copy — callers must not mutate it. */
  const postsIn = (locale: Locale): BlogPost[] => byLocale[locale];

  /** Categories in use, most populated first, then alphabetically. */
  function getAllCategories(locale: Locale = DEFAULT_LOCALE): BlogCategory[] {
    const counts = new Map<string, number>();
    for (const post of postsIn(locale)) {
      counts.set(post.category, (counts.get(post.category) ?? 0) + 1);
    }

    return [...counts.entries()]
      .map(([name, count]) => ({ name, slug: categorySlug(name), count }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  }

  return {
    /** Every article, newest first. Returns a copy, so callers may sort it freely. */
    getAllPosts: (locale = DEFAULT_LOCALE) => [...postsIn(locale)],

    getPost: (slug) => bySlug.get(slug),

    /**
     * Articles dated in the future.
     *
     * Lives here rather than in the admin page because reading the clock is impure, and a
     * React component body must stay pure for the compiler to reason about it.
     */
    getScheduledPosts() {
      const now = Date.now();
      // Every language: the admin schedules across the whole blog, not one locale's slice.
      return posts.filter((post) => new Date(post.publishedAt).getTime() > now);
    },

    getAllSlugs: (locale = DEFAULT_LOCALE) => postsIn(locale).map((post) => post.slug),

    getAllCategories,

    /** Accepts either the display name ("CV writing") or the slug ("cv-writing"). */
    getPostsByCategory(category, locale = DEFAULT_LOCALE) {
      const needle = categorySlug(category);
      return postsIn(locale).filter((post) => categorySlug(post.category) === needle);
    },

    /** Resolves a `?category=…` value to the canonical display name, if it matches one. */
    resolveCategory(value, locale = DEFAULT_LOCALE) {
      if (!value) return undefined;
      const needle = categorySlug(value);
      return getAllCategories(locale).find((category) => category.slug === needle);
    },

    /**
     * Related reading for a post: the slugs the author chose first, then same-category
     * articles, then articles sharing a tag, then whatever is newest. Deterministic, so
     * the page stays statically renderable.
     */
    getRelatedPosts(slug, limit = 3) {
      const current = bySlug.get(slug);
      if (!current) return postsIn(DEFAULT_LOCALE).slice(0, limit);

      // Related reading stays in the article's own language.
      const pool = postsIn(postLocale(current));

      const picked = new Map<string, BlogPost>();
      const add = (post: BlogPost | undefined) => {
        if (!post || post.slug === slug || picked.has(post.slug)) return;
        // A hand-picked slug in another language is skipped, not linked across languages.
        if (postLocale(post) !== postLocale(current)) return;
        if (picked.size < limit) picked.set(post.slug, post);
      };

      for (const related of current.related) add(bySlug.get(related));
      for (const post of pool) if (post.category === current.category) add(post);

      const tags = new Set(current.tags);
      for (const post of pool) if (post.tags.some((tag) => tags.has(tag))) add(post);
      for (const post of pool) add(post);

      return [...picked.values()];
    },

    /**
     * Neighbours in publication order. Posts are newest-first, so the older article sits
     * at the higher index — "previous" means earlier in time, not earlier in the list.
     */
    getAdjacentPosts(slug) {
      const current = bySlug.get(slug);
      if (!current) return { previous: undefined, next: undefined };
      // Neighbours within the same language: an article's "next" is never in another one.
      const pool = postsIn(postLocale(current));
      const index = pool.indexOf(current);
      return { previous: pool[index + 1], next: pool[index - 1] };
    },
  };
}

/** The bundled articles alone. Pages read the merged blog through `getBlog()` instead. */
export const bundledBlog: Blog = createBlog(BLOG_POSTS);

export const getAllPosts = bundledBlog.getAllPosts;
export const getPost = bundledBlog.getPost;
export const getScheduledPosts = bundledBlog.getScheduledPosts;
export const getAllSlugs = bundledBlog.getAllSlugs;
export const getAllCategories = bundledBlog.getAllCategories;
export const getPostsByCategory = bundledBlog.getPostsByCategory;
export const resolveCategory = bundledBlog.resolveCategory;
export const getRelatedPosts = bundledBlog.getRelatedPosts;
export const getAdjacentPosts = bundledBlog.getAdjacentPosts;

/* -------------------------------------------------------------------------- */
/* Presentation helpers                                                        */
/* -------------------------------------------------------------------------- */

export interface TocEntry {
  id: string;
  text: string;
}

/** On-page table of contents: the article's h2 blocks, with their anchor ids. */
export function getTableOfContents(post: BlogPost): TocEntry[] {
  return post.body
    .filter(
      (block): block is Extract<BlogBlock, { type: 'heading' }> =>
        block.type === 'heading' && block.level === 2,
    )
    .map((block) => ({ id: headingId(block.text), text: stripInlineMarkup(block.text) }));
}

/** Stable, locale-fixed date formatting — the same string on the server and the client. */
const DATE_TAG: Record<Locale, string> = {
  // `en-GB`, not `en`: the latter renders "September 16, 2025" and would silently
  // restyle the date on all ten existing articles.
  en: 'en-GB',
  fr: 'fr-FR',
  de: 'de-DE',
  nl: 'nl-NL',
};

export function formatPostDate(iso: string, locale: Locale = DEFAULT_LOCALE): string {
  return new Intl.DateTimeFormat(DATE_TAG[locale], {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(iso));
}
