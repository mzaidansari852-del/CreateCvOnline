import { getBlog } from '@/lib/blog-live';
import { blogFeedXml, feedResponse } from '@/lib/blog-feed';

/** RSS feed of this language's blog. Rebuilt with the blog when an article is published. */
export async function GET(): Promise<Response> {
  return feedResponse(blogFeedXml(await getBlog(), 'fr'));
}
