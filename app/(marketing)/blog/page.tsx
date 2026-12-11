import type { Metadata } from 'next';

import { BlogIndex, blogIndexMetadata, type SearchParams } from '@/components/blog/BlogIndex';

/**
 * The English blog index. The page is `BlogIndex`, shared with `/fr/blog` and
 * `/de/ratgeber`; this route only says which language it serves.
 */

export async function generateMetadata(props: {
  searchParams: Promise<SearchParams>;
}): Promise<Metadata> {
  return blogIndexMetadata('en', await props.searchParams);
}

export default async function BlogIndexPage(props: { searchParams: Promise<SearchParams> }) {
  return <BlogIndex locale="en" searchParams={await props.searchParams} />;
}
