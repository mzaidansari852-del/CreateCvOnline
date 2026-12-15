import { NextResponse } from 'next/server';

import { BLOG_POSTS_BY_SLUG } from '@/content/blog';
import { apiError, authedRoute, readJson } from '@/lib/api/handler';
import { refreshBlog } from '@/lib/blog-live';
import { createStoredPost, getStoredPost, listStoredPosts } from '@/lib/db/blog';
import { blogPostInputSchema } from '@/types/blog-admin';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/** Every article written in the console, drafts included. */
export const GET = authedRoute(
  { scope: 'admin-blog-list', requireAdmin: true, rateLimit: { max: 60, windowSeconds: 60 } },
  async () => NextResponse.json({ posts: await listStoredPosts() }),
);

/**
 * Creates an article, as a draft or published straight away.
 *
 * A slug used by a bundled article is refused here: the bundled one would win on the public
 * site, and the admin would be editing an article nobody can see.
 */
export const POST = authedRoute(
  { scope: 'admin-blog-create', requireAdmin: true, rateLimit: { max: 30, windowSeconds: 60 } },
  async ({ request, profile }) => {
    const input = await readJson(request, blogPostInputSchema);

    if (BLOG_POSTS_BY_SLUG.has(input.slug)) {
      return apiError(409, 'slug-taken', 'A built-in article already uses that address. Pick another slug.');
    }

    const created = await createStoredPost(input, profile.email || profile.uid);
    if (!created) {
      return apiError(409, 'slug-taken', 'Another article already uses that address. Pick another slug.');
    }

    if (input.status === 'published') refreshBlog(input);
    return NextResponse.json({ ok: true, post: await getStoredPost(input.slug) }, { status: 201 });
  },
);
