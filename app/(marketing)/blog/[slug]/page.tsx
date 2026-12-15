import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { ArticlePage } from '@/components/blog/ArticlePage';
import { getAllSlugs, postLocale } from '@/lib/blog';
import { getBlog } from '@/lib/blog-live';
import { ogImageUrl, pageMetadata } from '@/lib/seo/metadata';

/**
 * One page per English article.
 *
 * Every post is statically generated from `content/blog`. The page itself is
 * `ArticlePage`, shared with `/fr/blog/[slug]`: what belongs to this route is the set of
 * slugs it owns and the metadata it emits, both of which are language-specific.
 *
 * `getAllSlugs()` defaults to English, so French articles are not *prerendered* here. That
 * is not enough on its own, and the first version of this file relied on it: Next renders
 * an unknown slug on demand, `getPost()` resolves slugs across every language, and
 * `/blog/photo-sur-cv` went to production serving the French article — indexable, and
 * claiming itself as canonical, a full duplicate of `/fr/blog/photo-sur-cv`.
 *
 * Hence the language check below, in both the metadata and the page. `/fr/blog/[slug]`
 * has the mirror-image check, and `tests/lib/blog-routes.test.ts` calls both routes with
 * the other language's slugs.
 */

export function generateStaticParams(): { slug: string }[] {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const post = (await getBlog()).getPost(slug);

  // A slug that exists but belongs to another language is not this route's article.
  if (!post || postLocale(post) !== 'en') {
    return pageMetadata({
      title: 'Article not found',
      description: 'This article does not exist. Browse the CV advice blog instead.',
      path: `/blog/${slug}`,
      noindex: true,
    });
  }

  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    keywords: post.tags,
    image: ogImageUrl(post.title, post.category),
    type: 'article',
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
    authors: [post.author.name],
  });
}

export default async function BlogPostPage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const post = (await getBlog()).getPost(slug);
  if (!post || postLocale(post) !== 'en') notFound();

  return <ArticlePage post={post} />;
}
