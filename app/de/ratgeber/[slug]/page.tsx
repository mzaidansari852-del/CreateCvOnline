import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { ArticlePage } from '@/components/blog/ArticlePage';
import { getAllSlugs, postLocale } from '@/lib/blog';
import { getBlog } from '@/lib/blog-live';
import { ogImageUrl, pageMetadata } from '@/lib/seo/metadata';

/**
 * One page per German article.
 *
 * The page body is `ArticlePage`; only the slugs and the metadata are this route's own.
 * The language check in both functions is not optional: `getPost()` resolves slugs across
 * every language and Next renders unknown slugs on demand, so without it this route would
 * serve the French and English articles as duplicates at German URLs — the bug that
 * reached production on `/blog/[slug]`. `tests/lib/blog-routes.test.ts` covers all three.
 */

export function generateStaticParams(): { slug: string }[] {
  return getAllSlugs('de').map((slug) => ({ slug }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const post = (await getBlog()).getPost(slug);

  if (!post || postLocale(post) !== 'de') {
    return pageMetadata({
      title: 'Artikel nicht gefunden',
      description: 'Diesen Artikel gibt es nicht. Stöbern Sie stattdessen im Lebenslauf-Ratgeber.',
      path: `/de/ratgeber/${slug}`,
      locale: 'de',
      noindex: true,
    });
  }

  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/de/ratgeber/${post.slug}`,
    locale: 'de',
    keywords: post.tags,
    image: ogImageUrl(post.title, post.category),
    type: 'article',
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
    authors: [post.author.name],
  });
}

export default async function RatgeberArticlePage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const post = (await getBlog()).getPost(slug);
  if (!post || postLocale(post) !== 'de') notFound();

  return <ArticlePage post={post} />;
}
