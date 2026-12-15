import { z } from 'zod';

/**
 * Articles written in the admin console.
 *
 * They are stored in Firestore (`blogPosts/{slug}`) as Markdown plus metadata, and become
 * ordinary `BlogPost`s on the way out — see `lib/db/blog.ts`. Only `published` ones ever
 * reach a public page, the sitemap or a feed.
 */

export const BLOG_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const blogStatusSchema = z.enum(['draft', 'published']);
export type BlogStatus = z.infer<typeof blogStatusSchema>;

export const blogAuthorKeySchema = z.enum([
  'editorialTeam',
  'hiringDesk',
  'regionalDesk',
  'redactionFr',
  'redaktionDe',
  'saadTriss',
]);

const faqEntrySchema = z.object({
  question: z.string().trim().min(1).max(300),
  answer: z.string().trim().min(1).max(2000),
});

/**
 * What the editor sends. The slug travels in the URL for updates as well.
 *
 * A draft only needs a slug and a title, so half-written work can be saved. Publishing
 * needs everything a public page and its search result need.
 */
export const blogPostInputSchema = z
  .object({
    slug: z
      .string()
      .trim()
      .min(3)
      .max(90)
      .regex(BLOG_SLUG_PATTERN, 'Use lowercase letters, numbers and hyphens only.'),
    locale: z.enum(['en', 'fr', 'de']),
    title: z.string().trim().min(1, 'Give the article a title.').max(120),
    description: z.string().trim().max(170).default(''),
    excerpt: z.string().trim().max(300).default(''),
    category: z.string().trim().max(40).default(''),
    tags: z.array(z.string().trim().min(1).max(40)).max(12).default([]),
    author: blogAuthorKeySchema.default('editorialTeam'),
    faq: z.array(faqEntrySchema).max(12).default([]),
    markdown: z.string().max(100_000).default(''),
    status: blogStatusSchema,
    /** `YYYY-MM-DD` or an ISO instant; blank means "now" on first publish. */
    publishedAt: z.string().trim().max(40).nullable().default(null),
  })
  .superRefine((post, ctx) => {
    if (post.status !== 'published') return;
    const require = (ok: boolean, path: string, message: string) => {
      if (!ok) ctx.addIssue({ code: 'custom', path: [path], message });
    };
    require(post.title.length >= 5, 'title', 'A published article needs a title of at least 5 characters.');
    require(
      post.description.length >= 50,
      'description',
      'A published article needs a meta description of at least 50 characters.',
    );
    require(post.category.length >= 2, 'category', 'A published article needs a category.');
    require(post.markdown.trim().length > 0, 'markdown', 'A published article needs some text.');
  });
export type BlogPostInput = z.infer<typeof blogPostInputSchema>;

export interface StoredBlogPost extends Omit<BlogPostInput, 'publishedAt'> {
  /** Set on first publish (or from the editor's date field) and kept after that. */
  publishedAt: string | null;
  /** When the published text last changed — the date readers and Google see. */
  contentUpdatedAt: string | null;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
}
