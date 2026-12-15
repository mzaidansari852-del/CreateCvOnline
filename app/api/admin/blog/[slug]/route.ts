import { NextResponse } from 'next/server';

import { apiError, authedRoute, readJson } from '@/lib/api/handler';
import { refreshBlog } from '@/lib/blog-live';
import { deleteStoredPost, getStoredPost, updateStoredPost } from '@/lib/db/blog';
import { blogPostInputSchema } from '@/types/blog-admin';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type Params = { slug: string };

/**
 * Saves an article: edits, publishing and unpublishing all come through here.
 *
 * The slug is fixed once an article exists. Renaming a published article would break
 * every link and search result pointing at it; to move one, create a new article and
 * delete the old.
 */
export const PUT = authedRoute<Params>(
  { scope: 'admin-blog-update', requireAdmin: true, rateLimit: { max: 60, windowSeconds: 60 } },
  async ({ request, params, profile }) => {
    const input = await readJson(request, blogPostInputSchema);
    if (input.slug !== params.slug) {
      return apiError(422, 'slug-fixed', 'The address of an existing article cannot be changed.');
    }

    const existing = await getStoredPost(params.slug);
    if (!existing) return apiError(404, 'not-found', 'That article does not exist.');

    // The language is part of the address (`/blog/…` or `/fr/blog/…`), so it is fixed
    // too once the article has been published.
    if (existing.publishedAt && existing.locale !== input.locale) {
      return apiError(
        422,
        'locale-fixed',
        'The language of a published article cannot be changed: it is part of its address.',
      );
    }

    const saved = await updateStoredPost(existing, input, profile.email || profile.uid);

    // Refresh when the public site changes: a published edit, a publish or an unpublish.
    if (existing.status === 'published' || saved.status === 'published') {
      refreshBlog(saved);
    }
    return NextResponse.json({ ok: true, post: saved });
  },
);

export const DELETE = authedRoute<Params>(
  { scope: 'admin-blog-delete', requireAdmin: true, rateLimit: { max: 30, windowSeconds: 60 } },
  async ({ params }) => {
    const existing = await getStoredPost(params.slug);
    if (!existing) return apiError(404, 'not-found', 'That article does not exist.');

    await deleteStoredPost(params.slug);
    if (existing.status === 'published') refreshBlog(existing);
    return NextResponse.json({ ok: true });
  },
);
