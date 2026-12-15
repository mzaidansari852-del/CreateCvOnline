import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { BlogBody } from '@/components/blog/BlogBody';
import { BLOG_POSTS } from '@/content/blog';
import { createBlog, getAllPosts } from '@/lib/blog';
import { blogFeedXml } from '@/lib/blog-feed';
import { markdownToBlocks } from '@/lib/blog-markdown';
import { resolvePublishDate, toBlogPost } from '@/lib/db/blog';
import type { BlogPost } from '@/types/blog';
import { blogPostInputSchema, type StoredBlogPost } from '@/types/blog-admin';

/**
 * Articles written in the admin console: Markdown in, the same blocks and lookups as the
 * bundled articles out.
 */

vi.mock('next/cache', () => ({
  unstable_cache: (fn: () => unknown) => fn,
  revalidateTag: vi.fn(),
  revalidatePath: vi.fn(),
}));

const listPublishedPosts = vi.fn<() => Promise<BlogPost[]>>();
vi.mock('@/lib/db/blog', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/lib/db/blog')>()),
  listPublishedPosts: () => listPublishedPosts(),
}));

const credentials = { value: true };
vi.mock('@/lib/firebase/admin', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/lib/firebase/admin')>()),
  hasAdminCredentials: () => credentials.value,
}));

function stored(overrides: Partial<StoredBlogPost> = {}): StoredBlogPost {
  return {
    slug: 'cv-maroc-2027',
    locale: 'fr',
    title: 'Faire un CV au Maroc en 2027',
    description: 'Les règles d’un CV qui fonctionne au Maroc : format, langue, photo et ce que les recruteurs regardent en premier.',
    excerpt: '',
    category: 'International',
    tags: ['Maroc', 'CV'],
    author: 'redactionFr',
    faq: [],
    markdown: 'Intro.\n\n## Format\n\nTexte.',
    status: 'published',
    publishedAt: '2027-01-10T12:00:00.000Z',
    contentUpdatedAt: null,
    createdAt: '2027-01-09T10:00:00.000Z',
    updatedAt: '2027-01-10T12:00:00.000Z',
    createdBy: 'admin@example.com',
    updatedBy: 'admin@example.com',
    ...overrides,
  };
}

describe('markdownToBlocks', () => {
  it('maps every supported construct onto a block', () => {
    const blocks = markdownToBlocks(
      [
        '# Top',
        '### Sub',
        'One line',
        'continues here.',
        '',
        '- a',
        '- b',
        '',
        '1. first',
        '2. second',
        '',
        '- [ ] todo',
        '- [x] done',
        '',
        '> Wise words',
        '> — Someone',
        '',
        '> [!warning] Careful',
        '> Do not do this.',
        '',
        '| A | B |',
        '|---|---|',
        '| 1 |',
        '',
        '```ts',
        'const x = 1;',
        '```',
      ].join('\n'),
    );

    expect(blocks).toEqual([
      { type: 'heading', level: 2, text: 'Top' },
      { type: 'heading', level: 3, text: 'Sub' },
      { type: 'paragraph', text: 'One line continues here.' },
      { type: 'list', items: ['a', 'b'] },
      { type: 'list', ordered: true, items: ['first', 'second'] },
      { type: 'checklist', items: ['todo', 'done'] },
      { type: 'quote', text: 'Wise words', cite: 'Someone' },
      { type: 'callout', tone: 'warning', title: 'Careful', text: 'Do not do this.' },
      { type: 'table', head: ['A', 'B'], rows: [['1', '']] },
      { type: 'code', language: 'ts', code: 'const x = 1;' },
    ]);
  });

  it('returns nothing for an empty body', () => {
    expect(markdownToBlocks('  \n\n')).toEqual([]);
  });
});

describe('the editor payload', () => {
  const base = { slug: 'my-article', locale: 'en', title: 'Hi' } as const;

  it('saves a draft with only a slug and a title', () => {
    expect(blogPostInputSchema.safeParse({ ...base, status: 'draft' }).success).toBe(true);
  });

  it('refuses to publish without the fields a search result needs', () => {
    const result = blogPostInputSchema.safeParse({ ...base, status: 'published' });
    expect(result.success).toBe(false);
    const paths = result.error!.issues.map((issue) => issue.path.join('.'));
    expect(paths).toEqual(expect.arrayContaining(['title', 'description', 'category', 'markdown']));
  });

  it('refuses a slug that is not lowercase words and hyphens', () => {
    expect(
      blogPostInputSchema.safeParse({ ...base, slug: 'Mon Article', status: 'draft' }).success,
    ).toBe(false);
  });
});

describe('stored articles as public posts', () => {
  it('reads a bare date as midday UTC, so the day shown is the day typed', () => {
    expect(resolvePublishDate('2027-03-01', 'x')).toBe('2027-03-01T12:00:00.000Z');
    expect(resolvePublishDate(null, 'fallback')).toBe('fallback');
    expect(resolvePublishDate('nonsense', 'fallback')).toBe('fallback');
  });

  it('fills in the excerpt, byline, body and dates', () => {
    const post = toBlogPost(stored());
    expect(post.excerpt).toBe(stored().description);
    expect(post.author.name).toBe('La rédaction CreateCVOnline');
    expect(post.faq).toBeUndefined();
    expect(post.body[1]).toEqual({ type: 'heading', level: 2, text: 'Format' });
    expect(post.updatedAt).toBe(post.publishedAt);
  });
});

describe('getBlog', () => {
  afterEach(() => {
    credentials.value = true;
    listPublishedPosts.mockReset();
  });

  it('adds published admin articles to their own language only', async () => {
    const { getBlog } = await import('@/lib/blog-live');
    listPublishedPosts.mockResolvedValue([toBlogPost(stored())]);

    const blog = await getBlog();
    expect(blog.getPost('cv-maroc-2027')?.title).toBe('Faire un CV au Maroc en 2027');
    expect(blog.getAllSlugs('fr')).toContain('cv-maroc-2027');
    expect(blog.getAllSlugs('en')).not.toContain('cv-maroc-2027');
    expect(blog.getAllPosts('en')).toHaveLength(getAllPosts('en').length);
    // Related reading for it stays French.
    for (const related of blog.getRelatedPosts('cv-maroc-2027')) {
      expect(related.locale).toBe('fr');
    }
  });

  it('never lets an admin article replace a bundled one', async () => {
    const { mergePosts } = await import('@/lib/blog-live');
    const bundled = BLOG_POSTS[0]!;
    const clash = toBlogPost(stored({ slug: bundled.slug, title: 'Impostor' }));
    const blog = createBlog(mergePosts(BLOG_POSTS, [clash]));
    expect(blog.getPost(bundled.slug)?.title).toBe(bundled.title);
  });

  it('serves the bundled articles when Firestore cannot be read', async () => {
    vi.resetModules();
    const { getBlog } = await import('@/lib/blog-live');
    listPublishedPosts.mockRejectedValue(new Error('unavailable'));
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});

    const blog = await getBlog();
    expect(blog.getAllPosts('en')).toHaveLength(getAllPosts('en').length);
    spy.mockRestore();
  });
});

describe('the RSS feed', () => {
  it('lists the language’s articles with their text escaped', () => {
    const post = toBlogPost(stored({ title: 'CV & lettre <2027>' }));
    const xml = blogFeedXml(createBlog([post]), 'fr');
    expect(xml).toContain('<title>CV &amp; lettre &lt;2027&gt;</title>');
    expect(xml).toContain('/fr/blog/cv-maroc-2027</link>');
    expect(xml).toContain('<language>fr-FR</language>');
    expect(blogFeedXml(createBlog([post]), 'en')).not.toContain('<item>');
  });
});

describe('links typed in the editor', () => {
  it('renders an unsafe link target as plain text', () => {
    const { container } = render(
      <BlogBody
        blocks={markdownToBlocks('[click](javascript:void0) and [ok](/templates)')}
      />,
    );
    expect(screen.queryByRole('link', { name: 'click' })).toBeNull();
    expect(container.textContent).toContain('click and ok');
    expect(screen.getByRole('link', { name: 'ok' }).getAttribute('href')).toBe('/templates');
  });
});
