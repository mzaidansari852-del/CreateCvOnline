import { BLOG_POSTS } from '@/content/blog';
import { DEFAULT_LOCALE, type Locale } from '@/lib/i18n/locales';
import type { BlogBlock, BlogPost } from '@/types/blog';

/**
 * The blog's read API.
 *
 * Everything the app knows about articles comes through here rather than from
 * `content/blog` directly, for two reasons: reading time is *derived* from the body
 * instead of being typed by hand into every article, and the category/related/adjacent
 * lookups are computed once at module load rather than on every render.
 */

/** Average adult reading speed for prose of this kind. Deliberately conservative. */
const WORDS_PER_MINUTE = 225;

/* -------------------------------------------------------------------------- */
/* Text extraction                                                             */
/* -------------------------------------------------------------------------- */

/**
 * The minimal inline syntax article bodies may use: `[label](/path)`, `**strong**`
 * and `` `code` ``. `BlogBody` renders these; here they are stripped so that markup
 * never inflates a word count.
 */
export function stripInlineMarkup(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1');
}

/** All human-readable text in a block, in reading order. */
export function blockText(block: BlogBlock): string {
  switch (block.type) {
    case 'paragraph':
      return block.text;
    case 'heading':
      return block.text;
    case 'list':
      return block.items.join(' ');
    case 'quote':
      return block.cite ? `${block.text} ${block.cite}` : block.text;
    case 'callout':
      return `${block.title} ${block.text}`;
    case 'table':
      return [...block.head, ...block.rows.flat()].join(' ');
    case 'checklist':
      return block.items.join(' ');
    case 'code':
      return block.code;
  }
}

export function countWords(body: BlogBlock[]): number {
  const text = stripInlineMarkup(body.map(blockText).join(' '));
  return text.split(/\s+/).filter((token) => /[\p{L}\p{N}]/u.test(token)).length;
}

/** Reading time is computed from the body — articles never hand-write it. */
export function estimateReadingMinutes(body: BlogBlock[]): number {
  return Math.max(1, Math.round(countWords(body) / WORDS_PER_MINUTE));
}

export function getPostWordCount(post: BlogPost): number {
  return countWords(post.body);
}

/* -------------------------------------------------------------------------- */
/* Slugs and ids                                                               */
/* -------------------------------------------------------------------------- */

function slugify(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** URL slug for a category name, e.g. "ATS & applications" → "ats-applications". */
export function categorySlug(category: string): string {
  return slugify(category);
}

/** Anchor id for an in-article heading. Shared by `BlogBody` and the table of contents. */
export function headingId(text: string): string {
  return slugify(stripInlineMarkup(text));
}

/* -------------------------------------------------------------------------- */
/* The collection                                                              */
/* -------------------------------------------------------------------------- */

/** Sorted newest-first by `content/blog`, with reading time filled in from the body. */
const POSTS: BlogPost[] = BLOG_POSTS.map((post) => ({
  ...post,
  readingMinutes: estimateReadingMinutes(post.body),
}));

const BY_SLUG = new Map(POSTS.map((post) => [post.slug, post]));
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

/** Posts grouped by language, each group still newest-first. */
const BY_LOCALE: Record<Locale, BlogPost[]> = { en: [], fr: [], de: [], nl: [] };
for (const post of POSTS) BY_LOCALE[postLocale(post)].push(post);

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

/** The articles written in one language. Not a copy — callers must not mutate it. */
function postsIn(locale: Locale): BlogPost[] {
  return BY_LOCALE[locale];
}

/** Every article, newest first. Returns a copy, so callers may sort it freely. */
export function getAllPosts(locale: Locale = DEFAULT_LOCALE): BlogPost[] {
  return [...postsIn(locale)];
}

export function getPost(slug: string): BlogPost | undefined {
  return BY_SLUG.get(slug);
}

/**
 * Articles dated in the future.
 *
 * Lives here rather than in the admin page because reading the clock is impure, and a
 * React component body must stay pure for the compiler to reason about it.
 */
export function getScheduledPosts(): BlogPost[] {
  const now = Date.now();
  // Every language: the admin schedules across the whole blog, not one locale's slice.
  return POSTS.filter((post) => new Date(post.publishedAt).getTime() > now);
}

export function getAllSlugs(locale: Locale = DEFAULT_LOCALE): string[] {
  return postsIn(locale).map((post) => post.slug);
}

/* -------------------------------------------------------------------------- */
/* Categories                                                                  */
/* -------------------------------------------------------------------------- */

export interface BlogCategory {
  /** Display name exactly as written in the article. */
  name: string;
  /** URL-safe form used in `?category=…`. */
  slug: string;
  count: number;
}

/** Categories in use, most populated first, then alphabetically. */
export function getAllCategories(locale: Locale = DEFAULT_LOCALE): BlogCategory[] {
  const counts = new Map<string, number>();
  for (const post of postsIn(locale)) {
    counts.set(post.category, (counts.get(post.category) ?? 0) + 1);
  }

  return [...counts.entries()]
    .map(([name, count]) => ({ name, slug: categorySlug(name), count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

/** Accepts either the display name ("CV writing") or the slug ("cv-writing"). */
export function getPostsByCategory(
  category: string,
  locale: Locale = DEFAULT_LOCALE,
): BlogPost[] {
  const needle = categorySlug(category);
  return postsIn(locale).filter((post) => categorySlug(post.category) === needle);
}

/** Resolves a `?category=…` value to the canonical display name, if it matches one. */
export function resolveCategory(
  value: string | undefined,
  locale: Locale = DEFAULT_LOCALE,
): BlogCategory | undefined {
  if (!value) return undefined;
  const needle = categorySlug(value);
  return getAllCategories(locale).find((category) => category.slug === needle);
}

/* -------------------------------------------------------------------------- */
/* Relationships                                                               */
/* -------------------------------------------------------------------------- */

/**
 * Related reading for a post: the slugs the author chose first, then same-category
 * articles, then articles sharing a tag, then whatever is newest. Deterministic, so
 * the page stays statically renderable.
 */
export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  const current = BY_SLUG.get(slug);
  if (!current) return postsIn(DEFAULT_LOCALE).slice(0, limit);

  // Related reading stays in the article's own language.
  const pool = postsIn(postLocale(current));

  const picked = new Map<string, BlogPost>();
  const add = (post: BlogPost | undefined) => {
    if (!post || post.slug === slug || picked.has(post.slug)) return;
    if (picked.size < limit) picked.set(post.slug, post);
  };

  for (const related of current.related) add(BY_SLUG.get(related));
  for (const post of pool) if (post.category === current.category) add(post);

  const tags = new Set(current.tags);
  for (const post of pool) if (post.tags.some((tag) => tags.has(tag))) add(post);
  for (const post of pool) add(post);

  return [...picked.values()];
}

export interface AdjacentPosts {
  /** The article published immediately *before* this one. */
  previous: BlogPost | undefined;
  /** The article published immediately *after* this one. */
  next: BlogPost | undefined;
}

/**
 * Neighbours in publication order. `POSTS` is newest-first, so the older article sits
 * at the higher index — "previous" means earlier in time, not earlier in the list.
 */
export function getAdjacentPosts(slug: string): AdjacentPosts {
  const current = BY_SLUG.get(slug);
  if (!current) return { previous: undefined, next: undefined };
  // Neighbours within the same language: an article's "next" is never in another one.
  const pool = postsIn(postLocale(current));
  const index = pool.indexOf(current);
  return { previous: pool[index + 1], next: pool[index - 1] };
}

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
