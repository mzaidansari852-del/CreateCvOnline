import 'server-only';

import { blogPath, blogRoot, type Blog } from '@/lib/blog';
import { blogCopy } from '@/lib/i18n/blog-copy';
import type { Locale } from '@/lib/i18n/locales';
import { absoluteUrl, site } from '@/lib/site';

/**
 * An RSS 2.0 feed of one language's blog, newest 30 articles.
 *
 * Feed readers and aggregators pick up new articles from it, and Google accepts a feed as a
 * sitemap, which makes it a second, fast path to an article published from the console.
 */

const LANGUAGE_TAG: Record<Locale, string> = { en: 'en', fr: 'fr-FR', de: 'de-DE', nl: 'nl-NL' };

/** Where each language's feed is served. */
export function blogFeedPath(locale: Locale): string {
  return `${blogRoot(locale)}/feed.xml`;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function blogFeedXml(blog: Blog, locale: Locale): string {
  const copy = blogCopy(locale).index;
  const posts = blog.getAllPosts(locale).slice(0, 30);
  const newest = posts[0];

  const items = posts
    .map((post) => {
      const url = absoluteUrl(blogPath(post));
      return [
        '    <item>',
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${escapeXml(url)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
        `      <description>${escapeXml(post.excerpt || post.description)}</description>`,
        `      <category>${escapeXml(post.category)}</category>`,
        `      <pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>`,
        '    </item>',
      ].join('\n');
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${escapeXml(`${copy.metaTitle} | ${site.name}`)}</title>`,
    `    <link>${escapeXml(absoluteUrl(blogRoot(locale)))}</link>`,
    `    <description>${escapeXml(copy.metaDescription)}</description>`,
    `    <language>${LANGUAGE_TAG[locale]}</language>`,
    `    <atom:link href="${escapeXml(absoluteUrl(blogFeedPath(locale)))}" rel="self" type="application/rss+xml"/>`,
    newest ? `    <lastBuildDate>${new Date(newest.updatedAt).toUTCString()}</lastBuildDate>` : '',
    items,
    '  </channel>',
    '</rss>',
    '',
  ]
    .filter(Boolean)
    .join('\n');
}

export function feedResponse(xml: string): Response {
  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=3600',
    },
  });
}
