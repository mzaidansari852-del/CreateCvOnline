import type { Metadata } from 'next';
import Link from 'next/link';

import {
  AdminPageHeader,
  AdminTable,
  Env,
  StatTile,
  StatTileGrid,
  TableEmptyRow,
  Td,
  Th,
  formatCount,
} from '@/components/admin/primitives';
import { Alert, Badge } from '@/components/ui/feedback';
import { Card } from '@/components/ui/card';
import { ButtonLink } from '@/components/ui/button';
import { AdminDataAlert } from '@/components/admin/primitives';
import { loadAdmin } from '@/components/admin/data';
import { BLOG_POSTS } from '@/content/blog';
import { BLOG_LOCALES, blogPath, blogRoot, formatPostDate, getPostWordCount, postLocale } from '@/lib/blog';
import { getBlog } from '@/lib/blog-live';
import { listStoredPosts } from '@/lib/db/blog';
import { privateMetadata } from '@/lib/seo/metadata';
import type { StoredBlogPost } from '@/types/blog-admin';

export const metadata: Metadata = privateMetadata(
  'Blog',
  'Write, publish and manage blog articles.',
);

const LOCALE_BADGE: Record<string, string> = { en: 'EN', fr: 'FR', de: 'DE', nl: 'NL' };

function StoredPostsTable({ posts }: { posts: StoredBlogPost[] }) {
  return (
    <Card>
      <AdminTable minWidth={900}>
        <thead>
          <tr>
            <Th sticky>Title</Th>
            <Th>Status</Th>
            <Th>Language</Th>
            <Th>Category</Th>
            <Th align="right">Published</Th>
            <Th align="right">Last edit</Th>
            <Th align="right">Actions</Th>
          </tr>
        </thead>
        <tbody>
          {posts.length === 0 ? (
            <TableEmptyRow colSpan={7}>
              No articles written here yet. Press “New article” to write the first one.
            </TableEmptyRow>
          ) : (
            posts.map((post) => (
              <tr key={post.slug}>
                <Td sticky className="max-w-80">
                  <Link
                    href={`/admin/blog/${post.slug}`}
                    className="block truncate font-medium text-ink-900 hover:text-brand-700"
                    title={post.title}
                  >
                    {post.title || 'Untitled article'}
                  </Link>
                  <span className="mt-0.5 block truncate font-mono text-2xs text-ink-500">
                    {post.slug}
                  </span>
                </Td>
                <Td>
                  <Badge tone={post.status === 'published' ? 'success' : 'neutral'}>
                    {post.status === 'published' ? 'Published' : 'Draft'}
                  </Badge>
                </Td>
                <Td>{LOCALE_BADGE[post.locale]}</Td>
                <Td>{post.category || '—'}</Td>
                <Td align="right" className="whitespace-nowrap text-ink-600">
                  {post.publishedAt ? formatPostDate(post.publishedAt) : '—'}
                </Td>
                <Td align="right" className="whitespace-nowrap text-ink-600">
                  {formatPostDate(post.updatedAt)}
                </Td>
                <Td align="right" className="whitespace-nowrap">
                  <Link
                    href={`/admin/blog/${post.slug}`}
                    className="font-semibold text-brand-700 hover:text-brand-800"
                  >
                    Edit
                  </Link>
                  {post.status === 'published' ? (
                    <>
                      {' · '}
                      <Link
                        href={`${blogRoot(post.locale)}/${post.slug}`}
                        className="font-semibold text-brand-700 hover:text-brand-800"
                      >
                        View
                      </Link>
                    </>
                  ) : null}
                </Td>
              </tr>
            ))
          )}
        </tbody>
      </AdminTable>
    </Card>
  );
}

export default async function AdminBlogPage() {
  const blog = await getBlog();
  const stored = await loadAdmin(() => listStoredPosts());
  // Every language, so the totals cover the whole public blog.
  const posts = BLOG_LOCALES.flatMap((locale) => blog.getAllPosts(locale));
  const categories = new Set(posts.map((post) => post.category));
  const bundledSlugs = new Set(BLOG_POSTS.map((post) => post.slug));
  const bundled = posts.filter((post) => bundledSlugs.has(post.slug));
  const drafts = stored.data?.filter((post) => post.status === 'draft').length ?? 0;

  const totalWords = posts.reduce((sum, post) => sum + getPostWordCount(post), 0);
  const totalMinutes = posts.reduce((sum, post) => sum + post.readingMinutes, 0);
  const scheduled = blog.getScheduledPosts();

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Blog"
        description="Write and publish articles. Published articles appear on the public blog in their language, in the sitemap and in Google, straight away — no deploy needed."
        action={<ButtonLink href="/admin/blog/new">New article</ButtonLink>}
      />

      <StatTileGrid>
        <StatTile
          label="Live articles"
          value={String(posts.length)}
          hint={`${bundled.length} built in · ${posts.length - bundled.length} written here`}
        />
        <StatTile
          label="Drafts"
          value={String(drafts)}
          hint={`${categories.size} categories in use.`}
        />
        <StatTile
          label="Total words"
          value={formatCount(totalWords)}
          hint="Body text only, inline markup stripped."
        />
        <StatTile
          label="Reading time"
          value={`${totalMinutes} min`}
          hint={
            posts.length > 0
              ? `About ${Math.round(totalMinutes / posts.length)} minutes per article.`
              : 'No articles yet.'
          }
        />
      </StatTileGrid>

      {scheduled.length > 0 ? (
        <Alert tone="warning" title="Future-dated articles">
          <p>
            {scheduled.length} article{scheduled.length === 1 ? ' is' : 's are'} dated in the
            future. Nothing schedules a post — they are live as soon as they are published, so
            a future date only affects sort order and the date shown to readers.
          </p>
        </Alert>
      ) : null}

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-ink-950">Written here</h2>
        {stored.data ? (
          <StoredPostsTable posts={stored.data} />
        ) : (
          <AdminDataAlert configured={stored.configured} error={stored.error} what="Articles" />
        )}
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-ink-950">Built in</h2>
        <p className="text-sm text-ink-600">
          The original articles ship with the code in <Env>content/blog/</Env> and are changed
          by a developer. They are listed here for reference.
        </p>
      <Card>
        <AdminTable minWidth={1000}>
          <thead>
            <tr>
              <Th sticky>Title</Th>
              <Th>Slug</Th>
              <Th>Category</Th>
              <Th align="right">Published</Th>
              <Th align="right">Updated</Th>
              <Th align="right">Reading</Th>
              <Th align="right">Live post</Th>
            </tr>
          </thead>
          <tbody>
            {bundled.length === 0 ? (
              <TableEmptyRow colSpan={7}>No built-in articles.</TableEmptyRow>
            ) : (
              bundled.map((post) => (
                <tr key={post.slug}>
                  <Td sticky className="max-w-80">
                    <span className="block truncate font-medium text-ink-900" title={post.title}>
                      {post.title}
                    </span>
                    <span className="mt-0.5 block truncate text-2xs text-ink-500">
                      {post.author.name} · {post.tags.length} tag
                      {post.tags.length === 1 ? '' : 's'}
                      {post.faq?.length ? ` · ${post.faq.length} FAQ` : ''}
                    </span>
                  </Td>
                  <Td>
                    <span className="font-mono text-xs text-ink-600">{post.slug}</span>
                  </Td>
                  <Td>
                    <Badge tone="brand">{post.category}</Badge>{' '}
                    <span className="text-2xs text-ink-500">{LOCALE_BADGE[postLocale(post)]}</span>
                  </Td>
                  <Td align="right" className="whitespace-nowrap text-ink-600">
                    {formatPostDate(post.publishedAt)}
                  </Td>
                  <Td align="right" className="whitespace-nowrap text-ink-600">
                    {formatPostDate(post.updatedAt)}
                  </Td>
                  <Td align="right">{post.readingMinutes} min</Td>
                  <Td align="right">
                    <Link
                      href={blogPath(post)}
                      className="font-semibold text-brand-700 hover:text-brand-800"
                    >
                      View
                    </Link>
                  </Td>
                </tr>
              ))
            )}
          </tbody>
        </AdminTable>
      </Card>
      </section>
    </div>
  );
}
