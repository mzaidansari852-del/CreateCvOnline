import 'server-only';

import { revalidatePath, revalidateTag, unstable_cache } from 'next/cache';
import { cache } from 'react';

import { BLOG_POSTS } from '@/content/blog';
import { blogPath, blogRoot, createBlog, type Blog } from '@/lib/blog';
import { listPublishedPosts } from '@/lib/db/blog';
import { hasAdminCredentials } from '@/lib/firebase/admin';
import type { BlogPost } from '@/types/blog';

/**
 * The public blog: the bundled articles plus the ones published from the admin console.
 *
 * Firestore is read through `unstable_cache` under the `blog` tag, so a page view costs no
 * database read; publishing, editing or deleting an article calls `refreshBlog()`, which
 * drops that cache and the pages built from it. The hour-long fallback only matters if a
 * refresh were ever missed.
 *
 * When Firestore cannot be read — no credentials in a local checkout or a test run, or an
 * outage — the blog is the bundled articles alone. A database problem must never take
 * the 24 articles that need no database down with it.
 */

export const BLOG_CACHE_TAG = 'blog';

const readPublished = unstable_cache(() => listPublishedPosts(), ['blog-published-posts'], {
  tags: [BLOG_CACHE_TAG],
  revalidate: 3600,
});

/** Admin articles that can join the bundled ones: never one that would replace a bundled slug. */
export function mergePosts(bundled: BlogPost[], stored: BlogPost[]): BlogPost[] {
  const taken = new Set(bundled.map((post) => post.slug));
  return [...bundled, ...stored.filter((post) => !taken.has(post.slug))];
}

async function loadStored(): Promise<BlogPost[]> {
  if (!hasAdminCredentials()) return [];
  try {
    return await readPublished();
  } catch (error) {
    console.error('[blog] could not read published articles; serving bundled only:', error);
    return [];
  }
}

/** One merged collection per request. */
export const getBlog = cache(async (): Promise<Blog> => {
  return createBlog(mergePosts(BLOG_POSTS, await loadStored()));
});

/**
 * Makes a change visible on the public site immediately.
 *
 * The tag covers every page that read the collection; the paths are named as well so the
 * index, the article and the sitemap are rebuilt even if a page was cached before it
 * carried the tag.
 */
export function refreshBlog(post?: Pick<BlogPost, 'slug' | 'locale'>): void {
  // `expire: 0` rather than 'max': the admin who just pressed Publish opens the article
  // next, and stale-while-revalidate would show them the version from before the click.
  revalidateTag(BLOG_CACHE_TAG, { expire: 0 });
  if (post) {
    revalidatePath(blogPath(post as BlogPost));
    revalidatePath(blogRoot(post.locale ?? 'en'));
  }
  revalidatePath('/sitemap.xml');
}
