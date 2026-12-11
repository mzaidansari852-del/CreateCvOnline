import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { ArticlePage } from '@/components/blog/ArticlePage';
import { getAllSlugs, getPost } from '@/lib/blog';
import { ogImageUrl, pageMetadata } from '@/lib/seo/metadata';

/**
 * One page per English article.
 *
 * Every post is statically generated from `content/blog`. The page itself is
 * `ArticlePage`, shared with `/fr/blog/[slug]`: what belongs to this route is the set of
 * slugs it owns and the metadata it emits, both of which are language-specific.
 *
 * `getAllSlugs()` defaults to English, which is what keeps French articles from being
 * prerendered a second time under `/blog/` — see `lib/blog.ts`.
 */

export function generateStaticParams(): { slug: string }[] {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getPost(slug);

  if (!post) {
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
  const post = getPost(slug);
  if (!post) notFound();

  return <ArticlePage post={post} />;
}
