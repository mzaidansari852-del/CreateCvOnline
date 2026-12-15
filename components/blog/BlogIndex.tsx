import Link from 'next/link';
import type { Metadata } from 'next';

import {
  Breadcrumbs,
  CtaBanner,
  Section,
  SectionHeading,
} from '@/components/marketing/primitives';
import { ButtonLink } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/feedback';
import { FeaturedPostCard, PostCard } from '@/components/blog/PostCard';
import { JsonLd } from '@/components/seo/JsonLd';
import { blogPath, blogRoot, type Blog } from '@/lib/blog';
import { getBlog } from '@/lib/blog-live';
import { blogCopy } from '@/lib/i18n/blog-copy';
import type { Locale } from '@/lib/i18n/locales';
import { itemListSchema } from '@/lib/seo/schema';
import { pageMetadata } from '@/lib/seo/metadata';
import { absoluteUrl, site } from '@/lib/site';
import { blogFeedPath } from '@/lib/blog-feed';
import { cn } from '@/lib/utils/cn';
import type { BlogPost } from '@/types/blog';

/**
 * A blog index, in one language: `/blog`, `/fr/blog`, `/de/ratgeber`.
 *
 * Shared for the same reason as `ArticlePage`. The French index began as a copy of the
 * English one; German would have made three copies of the same 250 lines, and the next
 * layout change would have landed in one or two of them. The routes keep only what is
 * theirs — where they live — and pass a locale; everything else is here.
 *
 * Category filtering is a `next/link` writing to `?category=…` rather than client state,
 * so the page stays a server component, every filtered view has a real crawlable address,
 * and the whole thing works with JavaScript switched off. Same reasoning as the template
 * gallery — see `app/(marketing)/templates/page.tsx`.
 *
 * Every listing call passes the locale. Without it the French and German indexes would
 * quietly list the English guides.
 */

export type SearchParams = Record<string, string | string[] | undefined>;

function firstValue(value: string | string[] | undefined): string {
  const raw = Array.isArray(value) ? value[0] : value;
  return typeof raw === 'string' ? raw.trim() : '';
}

function categoryHref(locale: Locale, slug: string | null): string {
  const root = blogRoot(locale);
  return slug ? `${root}?category=${slug}` : root;
}

async function indexMetadata(
  locale: Locale,
  searchParams: SearchParams,
): Promise<Metadata> {
  const blog = await getBlog();
  const copy = blogCopy(locale).index;
  const requested = firstValue(searchParams.category);
  const category = blog.resolveCategory(requested, locale);
  const root = blogRoot(locale);

  if (!requested) {
    return pageMetadata({
      title: copy.metaTitle,
      description: copy.metaDescription,
      path: root,
      locale,
      keywords: copy.keywords,
    });
  }

  if (!category) {
    return pageMetadata({
      title: copy.metaTitle,
      description: copy.metaDescription,
      path: root,
      locale,
      // An unrecognised category is a dead end, not a page worth indexing.
      noindex: true,
    });
  }

  const posts = blog.getPostsByCategory(category.slug, locale);
  return pageMetadata({
    title: copy.categoryMetaTitle(category.name),
    description: copy.categoryMetaDescription(posts.length, category.name, site.name),
    path: categoryHref(locale, category.slug),
    locale,
  });
}

/**
 * The index metadata, plus the language's RSS feed as an alternate so browsers, feed
 * readers and crawlers can discover it from the page.
 */
export async function blogIndexMetadata(
  locale: Locale,
  searchParams: SearchParams,
): Promise<Metadata> {
  const metadata = await indexMetadata(locale, searchParams);
  return {
    ...metadata,
    alternates: {
      ...metadata.alternates,
      types: { 'application/rss+xml': absoluteUrl(blogFeedPath(locale)) },
    },
  };
}

function chipClass(active: boolean): string {
  return cn(
    'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600',
    active
      ? 'border-brand-600 bg-brand-600 text-white hover:bg-brand-700'
      : 'border-ink-200 bg-white text-ink-700 hover:border-brand-300 hover:text-brand-700',
  );
}

function CategoryChips({
  blog,
  locale,
  activeSlug,
}: {
  blog: Blog;
  locale: Locale;
  activeSlug: string | null;
}) {
  const copy = blogCopy(locale).index;
  const categories = blog.getAllCategories(locale);
  const total = blog.getAllPosts(locale).length;

  return (
    <nav aria-label={copy.filterLabel}>
      <ul className="flex flex-wrap items-center gap-2">
        <li>
          <Link
            href={categoryHref(locale, null)}
            className={chipClass(activeSlug === null)}
            aria-current={activeSlug === null ? 'true' : undefined}
          >
            {copy.allArticles}
            <span className="text-2xs opacity-70">{total}</span>
          </Link>
        </li>
        {categories.map((category) => {
          const active = category.slug === activeSlug;
          return (
            <li key={category.slug}>
              <Link
                href={categoryHref(locale, category.slug)}
                className={chipClass(active)}
                aria-current={active ? 'true' : undefined}
              >
                {category.name}
                <span className="text-2xs opacity-70">{category.count}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export async function BlogIndex({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: SearchParams;
}) {
  const blog = await getBlog();
  const chrome = blogCopy(locale);
  const copy = chrome.index;
  const root = blogRoot(locale);
  const requested = firstValue(searchParams.category);
  const category = blog.resolveCategory(requested, locale);

  // A `?category=` value that matches nothing yields an empty list on purpose: the reader
  // followed a stale link and deserves to be told so, not silently shown everything.
  const posts: BlogPost[] = requested
    ? category
      ? blog.getPostsByCategory(category.slug, locale)
      : []
    : blog.getAllPosts(locale);

  const [featured, ...rest] = posts;
  const total = blog.getAllPosts(locale).length;

  return (
    <>
      <Section size="sm">
        <Breadcrumbs
          items={[
            { name: chrome.homeLabel, path: chrome.homePath },
            { name: chrome.blogLabel, path: root },
          ]}
        />

        <SectionHeading
          as="h1"
          align="left"
          eyebrow={copy.eyebrow(total, site.name)}
          title={copy.heading(category?.name ?? null)}
          description={
            category ? (
              <p>{copy.categoryIntro(category.name)}</p>
            ) : (
              <>
                <p>{copy.intro[0]}</p>
                <p className="mt-3">{copy.intro[1]}</p>
              </>
            )
          }
        />

        <div className="mt-8">
          <CategoryChips blog={blog} locale={locale} activeSlug={category?.slug ?? null} />
        </div>
      </Section>

      <Section tone="muted" size="sm">
        {posts.length === 0 ? (
          <EmptyState
            title={copy.emptyTitle}
            description={copy.emptyDescription(requested)}
            action={<ButtonLink href={root}>{copy.emptyAction}</ButtonLink>}
            secondaryAction={
              <ButtonLink href={copy.emptySecondaryHref} variant="outline">
                {copy.emptySecondaryLabel}
              </ButtonLink>
            }
          />
        ) : (
          <>
            {featured ? <FeaturedPostCard post={featured} /> : null}

            {rest.length > 0 ? (
              <div className="mt-14">
                <h2 className="text-xl font-bold text-ink-950">
                  {copy.moreHeading(category?.name ?? null)}
                </h2>
                <p className="mt-1.5 text-sm text-ink-600">{copy.moreCount(rest.length)}</p>
                <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {rest.map((post) => (
                    <PostCard key={post.slug} post={post} />
                  ))}
                </div>
              </div>
            ) : (
              <p className="mt-8 text-sm text-ink-600">
                {copy.onlyOne(category?.name ?? null)}{' '}
                <Link
                  href={root}
                  className="font-medium text-brand-700 underline underline-offset-2 hover:text-brand-800"
                >
                  {copy.browseAll}
                </Link>
                .
              </p>
            )}
          </>
        )}
      </Section>

      <Section size="sm">
        <CtaBanner
          title={copy.ctaTitle}
          description={copy.ctaDescription}
          primaryLabel={copy.ctaPrimaryLabel}
          secondaryHref={copy.ctaSecondaryHref}
          secondaryLabel={copy.ctaSecondaryLabel}
          note={copy.ctaNote(site.name)}
        />
      </Section>

      {/* An empty list is not structured data worth emitting. */}
      {posts.length > 0 ? (
        <JsonLd
          nodes={[
            itemListSchema(
              posts.map((post) => ({
                name: post.title,
                path: blogPath(post),
                description: post.description,
              })),
              copy.itemListName(category?.name ?? null, site.name),
            ),
          ]}
        />
      ) : null}
    </>
  );
}
