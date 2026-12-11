import type { Metadata } from 'next';

import { BlogIndex, blogIndexMetadata, type SearchParams } from '@/components/blog/BlogIndex';

/**
 * The French blog index. The page is `BlogIndex`, shared with `/blog` and `/de/ratgeber`.
 *
 * The articles it lists are written for the French market rather than translated, and
 * carry no `hreflang` to the English ones; the index itself is paired with `/blog` in
 * `TRANSLATED_PATHS`, because the two indexes genuinely are the same section.
 */

export async function generateMetadata(props: {
  searchParams: Promise<SearchParams>;
}): Promise<Metadata> {
  return blogIndexMetadata('fr', await props.searchParams);
}

export default async function BlogIndexFrPage(props: { searchParams: Promise<SearchParams> }) {
  return <BlogIndex locale="fr" searchParams={await props.searchParams} />;
}
