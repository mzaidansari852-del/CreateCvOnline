import 'server-only';

import { BLOG_AUTHORS, editorialTeam } from '@/content/blog/authors';
import { markdownToBlocks } from '@/lib/blog-markdown';
import { adminDb, COLLECTIONS, toIso } from '@/lib/firebase/admin';
import type { BlogPost } from '@/types/blog';
import {
  blogPostInputSchema,
  type BlogPostInput,
  type StoredBlogPost,
} from '@/types/blog-admin';

/**
 * Repository for articles written in the admin console.
 *
 * One document per article in `blogPosts`, keyed by slug: the document id *is* the
 * address, so two articles can never claim the same URL, and `create()` refuses a slug
 * that is already taken without a separate read.
 */

function collection() {
  return adminDb().collection(COLLECTIONS.blogPosts);
}

function hydrate(id: string, raw: Record<string, unknown> | undefined): StoredBlogPost | null {
  if (!raw) return null;
  const parsed = blogPostInputSchema.safeParse({ ...raw, slug: id, publishedAt: null });
  // A document that no longer matches the schema is left out rather than half-rendered.
  if (!parsed.success) {
    console.error(`[blog] skipping blogPosts/${id}:`, parsed.error.issues[0]?.message);
    return null;
  }
  return {
    ...parsed.data,
    publishedAt: raw.publishedAt ? toIso(raw.publishedAt) : null,
    contentUpdatedAt: raw.contentUpdatedAt ? toIso(raw.contentUpdatedAt) : null,
    createdAt: toIso(raw.createdAt),
    updatedAt: toIso(raw.updatedAt),
    createdBy: typeof raw.createdBy === 'string' ? raw.createdBy : '',
    updatedBy: typeof raw.updatedBy === 'string' ? raw.updatedBy : '',
  };
}

/**
 * The date an article is published at.
 *
 * A bare `YYYY-MM-DD` from the editor's date field is read as midday UTC rather than
 * midnight, so the day shown on the page is the day typed in every time zone.
 */
export function resolvePublishDate(value: string | null, fallback: string): string {
  if (!value) return fallback;
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return `${value}T12:00:00.000Z`;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? fallback : parsed.toISOString();
}

/** The public shape. Reading time is filled in by `createBlog`. */
export function toBlogPost(post: StoredBlogPost): BlogPost {
  const publishedAt = post.publishedAt ?? post.updatedAt;
  return {
    slug: post.slug,
    locale: post.locale,
    title: post.title,
    description: post.description,
    excerpt: post.excerpt || post.description,
    category: post.category,
    tags: post.tags,
    publishedAt,
    updatedAt: post.contentUpdatedAt ?? publishedAt,
    readingMinutes: 0,
    author: BLOG_AUTHORS[post.author] ?? editorialTeam,
    faq: post.faq.length > 0 ? post.faq : undefined,
    body: markdownToBlocks(post.markdown),
    related: [],
  };
}

/** Every stored article, drafts included, most recently edited first. For the admin. */
export async function listStoredPosts(): Promise<StoredBlogPost[]> {
  const snapshot = await collection().get();
  return snapshot.docs
    .map((doc) => hydrate(doc.id, doc.data()))
    .filter((post): post is StoredBlogPost => post !== null)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

/** Published articles only, as public posts. */
export async function listPublishedPosts(): Promise<BlogPost[]> {
  const snapshot = await collection().where('status', '==', 'published').get();
  return snapshot.docs
    .map((doc) => hydrate(doc.id, doc.data()))
    .filter((post): post is StoredBlogPost => post !== null && post.status === 'published')
    .map(toBlogPost);
}

export async function getStoredPost(slug: string): Promise<StoredBlogPost | null> {
  const doc = await collection().doc(slug).get();
  return doc.exists ? hydrate(doc.id, doc.data()) : null;
}

function fieldsOf(input: BlogPostInput) {
  return {
    locale: input.locale,
    title: input.title,
    description: input.description,
    excerpt: input.excerpt,
    category: input.category,
    tags: input.tags,
    author: input.author,
    faq: input.faq,
    markdown: input.markdown,
    status: input.status,
  };
}

/** Creates an article. Returns false when the slug is already taken. */
export async function createStoredPost(input: BlogPostInput, by: string): Promise<boolean> {
  const now = new Date().toISOString();
  const publishing = input.status === 'published';
  try {
    await collection()
      .doc(input.slug)
      .create({
        ...fieldsOf(input),
        publishedAt: publishing ? resolvePublishDate(input.publishedAt, now) : null,
        contentUpdatedAt: null,
        createdAt: now,
        updatedAt: now,
        createdBy: by,
        updatedBy: by,
      });
    return true;
  } catch (error) {
    // gRPC ALREADY_EXISTS.
    if ((error as { code?: unknown }).code === 6) return false;
    throw error;
  }
}

/**
 * Saves an article that already exists. The slug never changes here.
 *
 * The publish date is fixed on first publish and only moves if the editor's date field
 * is changed. `contentUpdatedAt` — the "Updated" date readers see and `dateModified` in
 * the structured data — moves only when a published article is edited after it went out,
 * so fixing a draft never shows as an update.
 */
export async function updateStoredPost(
  existing: StoredBlogPost,
  input: BlogPostInput,
  by: string,
): Promise<StoredBlogPost> {
  const now = new Date().toISOString();
  const publishing = input.status === 'published';
  const wasPublished = existing.status === 'published';

  const publishedAt = publishing
    ? resolvePublishDate(input.publishedAt, existing.publishedAt ?? now)
    : existing.publishedAt;

  const textChanged =
    existing.markdown !== input.markdown ||
    existing.title !== input.title ||
    existing.description !== input.description ||
    JSON.stringify(existing.faq) !== JSON.stringify(input.faq);

  const contentUpdatedAt =
    publishing && wasPublished && textChanged ? now : existing.contentUpdatedAt;

  const next = {
    ...fieldsOf(input),
    publishedAt,
    contentUpdatedAt,
    updatedAt: now,
    updatedBy: by,
  };
  await collection().doc(existing.slug).set(next, { merge: true });
  return { ...existing, ...next, slug: existing.slug };
}

export async function deleteStoredPost(slug: string): Promise<void> {
  await collection().doc(slug).delete();
}
