import type { Metadata } from 'next';

import { BlogIndex, blogIndexMetadata, type SearchParams } from '@/components/blog/BlogIndex';

/**
 * The German advice index, at `/de/ratgeber` rather than `/de/blog` — Ratgeber is the word
 * German readers search for. The page is `BlogIndex`, shared with `/blog` and `/fr/blog`.
 *
 * The articles are written for German applicants, not translated: the Bewerbungsfoto, the
 * month-precise CV and the expectation of a gap-free history are German questions with
 * German answers.
 */

export async function generateMetadata(props: {
  searchParams: Promise<SearchParams>;
}): Promise<Metadata> {
  return blogIndexMetadata('de', await props.searchParams);
}

export default async function RatgeberPage(props: { searchParams: Promise<SearchParams> }) {
  return <BlogIndex locale="de" searchParams={await props.searchParams} />;
}
