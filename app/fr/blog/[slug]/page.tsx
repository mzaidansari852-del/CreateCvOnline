import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { ArticlePage } from '@/components/blog/ArticlePage';
import { getAllSlugs, postLocale } from '@/lib/blog';
import { getBlog } from '@/lib/blog-live';
import { ogImageUrl, pageMetadata } from '@/lib/seo/metadata';

/**
 * One page per French article.
 *
 * The page body is `ArticlePage`, shared with `/blog/[slug]`; only the slugs and the
 * metadata are this route's own.
 *
 * There is no `hreflang` to an English equivalent because there is no equivalent. These
 * articles answer questions that are specific to applying in France — whether to put a
 * photo on a CV has one answer in Paris and another in London — rather than translating
 * the English ones. `lib/i18n/locales.ts` sets out why an unpaired page is better off
 * claiming nothing than pointing at an approximation.
 */

export function generateStaticParams(): { slug: string }[] {
  return getAllSlugs('fr').map((slug) => ({ slug }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const post = (await getBlog()).getPost(slug);

  // A slug that exists but belongs to another language is not this route's article.
  if (!post || postLocale(post) !== 'fr') {
    return pageMetadata({
      title: 'Article introuvable',
      description: 'Cet article n’existe pas. Parcourez plutôt les conseils CV.',
      path: `/fr/blog/${slug}`,
      locale: 'fr',
      noindex: true,
    });
  }

  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/fr/blog/${post.slug}`,
    locale: 'fr',
    keywords: post.tags,
    image: ogImageUrl(post.title, post.category),
    type: 'article',
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
    authors: [post.author.name],
  });
}

export default async function ArticleFrPage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const post = (await getBlog()).getPost(slug);
  if (!post || postLocale(post) !== 'fr') notFound();

  return <ArticlePage post={post} />;
}
