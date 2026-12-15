'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';

import { BlogBody } from '@/components/blog/BlogBody';
import { Button, ButtonLink } from '@/components/ui/button';
import { Alert, Badge } from '@/components/ui/feedback';
import { Panel } from '@/components/ui/card';
import { Field, Input, Select, Textarea } from '@/components/ui/form';
import { ConfirmDialog } from '@/components/ui/modal';
import { useToast } from '@/components/ui/toast';
import { BLOG_AUTHORS, type BlogAuthorKey } from '@/content/blog/authors';
import { markdownToBlocks } from '@/lib/blog-markdown';
import { countWords, estimateReadingMinutes, slugify } from '@/lib/blog-text';
import { cn } from '@/lib/utils/cn';
import type { BlogBlock } from '@/types/blog';
import type { BlogStatus, StoredBlogPost } from '@/types/blog-admin';

/**
 * Write, preview and publish one article.
 *
 * The body is Markdown, converted to the same blocks the public page renders, so the
 * preview beside the editor is the article exactly as readers will see it. The SEO
 * checklist reads the same values: it is advice, not a gate — only the server's rules
 * (title, description, category and some text) can stop a publish.
 */

type Locale = 'en' | 'fr' | 'de';

const LOCALE_LABEL: Record<Locale, string> = { en: 'English', fr: 'Français', de: 'Deutsch' };
const LOCALE_ROOT: Record<Locale, string> = { en: '/blog', fr: '/fr/blog', de: '/de/ratgeber' };

const MARKDOWN_HELP = `## Section heading      ### Sub-heading
**bold**   \`code\`   [link text](/templates)
- bullet            1. numbered          - [ ] checklist item
> quote             > — Source (last line of a quote)
> [!info] Callout title     (also [!success], [!warning])
> Callout text
| Column | Column |
|--------|--------|
| cell   | cell   |`;

const STARTER = `Open with two or three sentences that answer the reader's question straight away.

## First section

Explain the point. Link to a useful page, for example the [CV templates](/templates).

- A concrete tip
- Another concrete tip

## Second section

> [!info] Good to know
> A short, practical aside.
`;

interface FaqEntry {
  question: string;
  answer: string;
}

interface Check {
  ok: boolean;
  label: string;
}

function seoChecks(input: {
  title: string;
  description: string;
  slug: string;
  tags: string[];
  blocks: BlogBlock[];
  words: number;
}): Check[] {
  const h2 = input.blocks.filter((block) => block.type === 'heading' && block.level === 2).length;
  const text = JSON.stringify(input.blocks);
  const internalLinks = (text.match(/\]\(\/(?!\/)/g) ?? []).length;
  const firstParagraph = input.blocks.find((block) => block.type === 'paragraph');
  const firstWords = new Set(
    (firstParagraph?.type === 'paragraph' ? firstParagraph.text : '')
      .toLowerCase()
      .split(/[^\p{L}\p{N}]+/u),
  );
  const keyWords = input.title
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter((word) => word.length > 3);
  const shared = keyWords.filter((word) => firstWords.has(word)).length;

  return [
    {
      ok: input.title.length >= 30 && input.title.length <= 60,
      label: `Title is 30–60 characters (${input.title.length}) so Google shows it whole`,
    },
    {
      ok: input.description.length >= 120 && input.description.length <= 160,
      label: `Meta description is 120–160 characters (${input.description.length})`,
    },
    {
      ok: input.slug.length > 0 && input.slug.length <= 60 && input.slug.split('-').length <= 8,
      label: 'Address is short and readable (at most 60 characters)',
    },
    { ok: input.words >= 800, label: `At least 800 words for a full guide (${input.words})` },
    { ok: h2 >= 3, label: `At least 3 sections with ## headings (${h2})` },
    {
      ok: internalLinks >= 2,
      label: `At least 2 links to other pages of the site (${internalLinks})`,
    },
    {
      ok: keyWords.length > 0 && shared >= Math.min(2, keyWords.length),
      label: 'The first paragraph repeats the main words of the title',
    },
    { ok: input.tags.length >= 2, label: `At least 2 tags (${input.tags.length})` },
  ];
}

function counterTone(length: number, min: number, max: number): string {
  if (length === 0) return 'text-ink-500';
  return length >= min && length <= max ? 'text-success-700' : 'text-warning-700';
}

export function BlogEditor({
  initial,
  categories,
  siteUrl,
}: {
  initial: StoredBlogPost | null;
  /** Categories already in use, offered as suggestions. */
  categories: string[];
  siteUrl: string;
}) {
  const router = useRouter();
  const toast = useToast();
  const isNew = initial === null;
  const wasPublished = Boolean(initial?.publishedAt);

  const [title, setTitle] = useState(initial?.title ?? '');
  const [slug, setSlug] = useState(initial?.slug ?? '');
  const [slugTouched, setSlugTouched] = useState(!isNew);
  const [locale, setLocale] = useState<Locale>(initial?.locale ?? 'fr');
  const [description, setDescription] = useState(initial?.description ?? '');
  const [excerpt, setExcerpt] = useState(initial?.excerpt ?? '');
  const [category, setCategory] = useState(initial?.category ?? '');
  const [tags, setTags] = useState((initial?.tags ?? []).join(', '));
  const [author, setAuthor] = useState<BlogAuthorKey>(initial?.author ?? 'editorialTeam');
  const [faq, setFaq] = useState<FaqEntry[]>(initial?.faq ?? []);
  const [markdown, setMarkdown] = useState(initial?.markdown ?? STARTER);
  const [publishedAt, setPublishedAt] = useState(initial?.publishedAt?.slice(0, 10) ?? '');
  const [status, setStatus] = useState<BlogStatus>(initial?.status ?? 'draft');

  const [busy, setBusy] = useState<BlogStatus | 'delete' | null>(null);
  const [errors, setErrors] = useState<string[]>([]);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [view, setView] = useState<'write' | 'preview'>('write');

  const tagList = useMemo(
    () =>
      tags
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean),
    [tags],
  );
  const blocks = useMemo(() => markdownToBlocks(markdown), [markdown]);
  const words = useMemo(() => countWords(blocks), [blocks]);
  const checks = seoChecks({ title, description, slug, tags: tagList, blocks, words });
  const passed = checks.filter((check) => check.ok).length;

  const path = `${LOCALE_ROOT[locale]}/${slug || 'your-article'}`;
  const publicUrl = `${siteUrl.replace(/\/$/, '')}${path}`;

  function onTitle(value: string) {
    setTitle(value);
    if (!slugTouched) setSlug(slugify(value).slice(0, 60).replace(/-+$/, ''));
  }

  async function save(nextStatus: BlogStatus) {
    setErrors([]);
    setBusy(nextStatus);
    try {
      const response = await fetch(isNew ? '/api/admin/blog' : `/api/admin/blog/${initial?.slug}`, {
        method: isNew ? 'POST' : 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slug,
          locale,
          title,
          description,
          excerpt,
          category,
          tags: tagList,
          author,
          faq: faq.filter((entry) => entry.question.trim() && entry.answer.trim()),
          markdown,
          status: nextStatus,
          publishedAt: publishedAt || null,
        }),
      });
      const payload = await response.json().catch(() => null);

      if (!response.ok) {
        const issues: { path: string; message: string }[] = payload?.error?.details?.issues ?? [];
        const messages = issues.length
          ? issues.map((issue) => (issue.path ? `${issue.path}: ${issue.message}` : issue.message))
          : [payload?.error?.message ?? 'The article could not be saved.'];
        setErrors(messages);
        toast.error('Not saved', messages[0]);
        return;
      }

      setStatus(nextStatus);
      toast.success(
        nextStatus === 'published' ? 'Published' : 'Draft saved',
        nextStatus === 'published' ? 'The article is live.' : 'Only admins can see it.',
      );
      if (isNew) router.replace(`/admin/blog/${slug}`);
      router.refresh();
    } finally {
      setBusy(null);
    }
  }

  async function remove() {
    if (!initial) return;
    setBusy('delete');
    try {
      const response = await fetch(`/api/admin/blog/${initial?.slug}`, { method: 'DELETE' });
      if (!response.ok) {
        toast.error('Not deleted', 'Please try again.');
        return;
      }
      toast.success('Article deleted', initial.title);
      router.push('/admin/blog');
      router.refresh();
    } finally {
      setBusy(null);
      setConfirmDelete(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3">
        <Badge tone={status === 'published' ? 'success' : 'neutral'}>
          {status === 'published' ? 'Published' : 'Draft'}
        </Badge>
        {status === 'published' && !isNew ? (
          <a
            href={path}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-semibold text-brand-700 hover:text-brand-800"
          >
            View live article ↗
          </a>
        ) : null}
        <div className="ml-auto flex flex-wrap gap-2">
          {!isNew ? (
            <Button variant="ghost" onClick={() => setConfirmDelete(true)} disabled={busy !== null}>
              Delete
            </Button>
          ) : null}
          {status === 'published' && !isNew ? (
            <Button
              variant="outline"
              onClick={() => save('draft')}
              loading={busy === 'draft'}
              disabled={busy !== null}
            >
              Unpublish
            </Button>
          ) : (
            <Button
              variant="outline"
              onClick={() => save('draft')}
              loading={busy === 'draft'}
              disabled={busy !== null}
            >
              Save draft
            </Button>
          )}
          <Button
            onClick={() => save('published')}
            loading={busy === 'published'}
            disabled={busy !== null}
          >
            {status === 'published' && !isNew ? 'Update' : 'Publish'}
          </Button>
        </div>
      </div>

      {errors.length > 0 ? (
        <Alert tone="danger" title="Not saved">
          <ul className="list-disc pl-5">
            {errors.map((message) => (
              <li key={message}>{message}</li>
            ))}
          </ul>
        </Alert>
      ) : null}

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-6">
          <Panel title="Article">
            <div className="flex flex-col gap-5">
              <Field label="Title (H1)" required hint="Shown as the page heading and in Google.">
                {({ id, describedBy }) => (
                  <Input
                    id={id}
                    aria-describedby={describedBy}
                    value={title}
                    onChange={(event) => onTitle(event.target.value)}
                    maxLength={120}
                    placeholder="How to write a CV with no experience"
                  />
                )}
              </Field>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  label="Address (slug)"
                  required
                  hint={
                    isNew
                      ? 'Lowercase words joined by hyphens. Cannot be changed after the first save.'
                      : 'Fixed: changing it would break links and search results.'
                  }
                >
                  {({ id, describedBy }) => (
                    <Input
                      id={id}
                      aria-describedby={describedBy}
                      value={slug}
                      disabled={!isNew}
                      onChange={(event) => {
                        setSlugTouched(true);
                        setSlug(event.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-'));
                      }}
                      maxLength={90}
                    />
                  )}
                </Field>
                <Field
                  label="Language"
                  hint={
                    wasPublished
                      ? 'Fixed after publishing: it is part of the address.'
                      : 'Decides which blog it appears in.'
                  }
                >
                  {({ id, describedBy }) => (
                    <Select
                      id={id}
                      aria-describedby={describedBy}
                      value={locale}
                      disabled={wasPublished}
                      onChange={(event) => setLocale(event.target.value as Locale)}
                    >
                      {(Object.keys(LOCALE_LABEL) as Locale[]).map((value) => (
                        <option key={value} value={value}>
                          {LOCALE_LABEL[value]} — {LOCALE_ROOT[value]}
                        </option>
                      ))}
                    </Select>
                  )}
                </Field>
              </div>

              <Field label="Meta description" required hint="The grey text under the title in Google. Aim for 120–160 characters.">
                {({ id, describedBy }) => (
                  <div>
                    <Textarea
                      id={id}
                      aria-describedby={describedBy}
                      value={description}
                      onChange={(event) => setDescription(event.target.value)}
                      maxLength={170}
                      rows={2}
                    />
                    <p className={cn('mt-1 text-right text-2xs', counterTone(description.length, 120, 160))}>
                      {description.length} / 160
                    </p>
                  </div>
                )}
              </Field>

              <Field label="Card excerpt" hint="Optional. Shown on the blog list; the meta description is used when empty.">
                {({ id, describedBy }) => (
                  <Textarea
                    id={id}
                    aria-describedby={describedBy}
                    value={excerpt}
                    onChange={(event) => setExcerpt(event.target.value)}
                    maxLength={300}
                    rows={2}
                  />
                )}
              </Field>
            </div>
          </Panel>

          <Panel
            title="Body"
            description="Markdown. The preview shows the article exactly as it will appear."
            action={
              <div className="inline-flex rounded-lg border border-ink-200 p-0.5 text-sm">
                {(['write', 'preview'] as const).map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setView(value)}
                    aria-pressed={view === value}
                    className={cn(
                      'rounded-md px-3 py-1 font-medium capitalize',
                      view === value ? 'bg-ink-900 text-white' : 'text-ink-600 hover:text-ink-900',
                    )}
                  >
                    {value}
                  </button>
                ))}
              </div>
            }
          >
            {view === 'write' ? (
              <div className="space-y-3">
                <Textarea
                  aria-label="Article body in Markdown"
                  value={markdown}
                  onChange={(event) => setMarkdown(event.target.value)}
                  rows={28}
                  className="font-mono text-[13px]"
                  spellCheck
                />
                <p className="text-2xs text-ink-500">
                  {words} words · about {estimateReadingMinutes(blocks)} min read
                </p>
                <details className="rounded-lg bg-ink-50 p-3 text-xs text-ink-700">
                  <summary className="cursor-pointer font-semibold">Formatting help</summary>
                  <pre className="mt-2 overflow-x-auto font-mono text-2xs leading-relaxed whitespace-pre">
                    {MARKDOWN_HELP}
                  </pre>
                </details>
              </div>
            ) : (
              <div className="max-h-[70vh] overflow-y-auto">
                <h1 className="mb-6 text-3xl font-extrabold tracking-tight text-ink-950">
                  {title || 'Untitled article'}
                </h1>
                {blocks.length > 0 ? (
                  <BlogBody blocks={blocks} />
                ) : (
                  <p className="text-sm text-ink-500">Nothing written yet.</p>
                )}
              </div>
            )}
          </Panel>

          <Panel
            title="FAQ"
            description="Optional questions and answers. Shown under the article and sent to Google as FAQ structured data."
            action={
              <Button
                variant="outline"
                size="sm"
                onClick={() => setFaq((current) => [...current, { question: '', answer: '' }])}
                disabled={faq.length >= 12}
              >
                Add question
              </Button>
            }
          >
            {faq.length === 0 ? (
              <p className="text-sm text-ink-500">No questions yet.</p>
            ) : (
              <div className="space-y-4">
                {faq.map((entry, index) => (
                  <div key={index} className="space-y-2 rounded-lg border border-ink-200 p-3">
                    <Input
                      aria-label={`Question ${index + 1}`}
                      placeholder="Question"
                      value={entry.question}
                      maxLength={300}
                      onChange={(event) =>
                        setFaq((current) =>
                          current.map((item, at) =>
                            at === index ? { ...item, question: event.target.value } : item,
                          ),
                        )
                      }
                    />
                    <Textarea
                      aria-label={`Answer ${index + 1}`}
                      placeholder="Answer"
                      value={entry.answer}
                      maxLength={2000}
                      rows={3}
                      onChange={(event) =>
                        setFaq((current) =>
                          current.map((item, at) =>
                            at === index ? { ...item, answer: event.target.value } : item,
                          ),
                        )
                      }
                    />
                    <div className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setFaq((current) => current.filter((_, at) => at !== index))}
                      >
                        Remove
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Panel>
        </div>

        <div className="space-y-6 xl:sticky xl:top-6">
          <Panel title="Google preview">
            <div className="space-y-1">
              <p className="truncate text-xs text-ink-600">{publicUrl}</p>
              <p className="line-clamp-2 text-lg leading-snug text-[#1a0dab]">
                {title || 'Article title'}
              </p>
              <p className="line-clamp-3 text-sm text-ink-700">
                {description || 'The meta description appears here.'}
              </p>
            </div>
          </Panel>

          <Panel title={`SEO checklist · ${passed}/${checks.length}`}>
            <ul className="space-y-2 text-sm">
              {checks.map((check) => (
                <li key={check.label} className="flex gap-2">
                  <span
                    aria-hidden
                    className={cn('font-bold', check.ok ? 'text-success-600' : 'text-warning-600')}
                  >
                    {check.ok ? '✓' : '!'}
                  </span>
                  <span className={check.ok ? 'text-ink-700' : 'text-ink-900'}>
                    <span className="sr-only">{check.ok ? 'Done: ' : 'To improve: '}</span>
                    {check.label}
                  </span>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel title="Details">
            <div className="flex flex-col gap-4">
              <Field label="Category" required hint="Pick one in use when it fits; it groups articles on the blog.">
                {({ id, describedBy }) => (
                  <>
                    <Input
                      id={id}
                      aria-describedby={describedBy}
                      list="blog-categories"
                      value={category}
                      maxLength={40}
                      onChange={(event) => setCategory(event.target.value)}
                    />
                    <datalist id="blog-categories">
                      {categories.map((name) => (
                        <option key={name} value={name} />
                      ))}
                    </datalist>
                  </>
                )}
              </Field>
              <Field label="Tags" hint="Comma separated, e.g. CV, Students, Morocco.">
                {({ id, describedBy }) => (
                  <Input
                    id={id}
                    aria-describedby={describedBy}
                    value={tags}
                    onChange={(event) => setTags(event.target.value)}
                  />
                )}
              </Field>
              <Field label="Author">
                {({ id }) => (
                  <Select
                    id={id}
                    value={author}
                    onChange={(event) => setAuthor(event.target.value as BlogAuthorKey)}
                  >
                    {(Object.keys(BLOG_AUTHORS) as BlogAuthorKey[]).map((key) => (
                      <option key={key} value={key}>
                        {BLOG_AUTHORS[key].name}
                      </option>
                    ))}
                  </Select>
                )}
              </Field>
              <Field label="Publish date" hint="Leave empty to use the day you publish.">
                {({ id, describedBy }) => (
                  <Input
                    id={id}
                    aria-describedby={describedBy}
                    type="date"
                    value={publishedAt}
                    onChange={(event) => setPublishedAt(event.target.value)}
                  />
                )}
              </Field>
            </div>
          </Panel>

          <ButtonLink href="/admin/blog" variant="ghost">
            ← All articles
          </ButtonLink>
        </div>
      </div>

      <ConfirmDialog
        open={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        onConfirm={remove}
        loading={busy === 'delete'}
        title="Delete this article?"
        description={`"${initial?.title ?? ''}" will be removed${status === 'published' ? ' from the website' : ''}. This cannot be undone.`}
        confirmLabel="Delete article"
      />
    </div>
  );
}
