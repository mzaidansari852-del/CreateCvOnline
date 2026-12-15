import Link from 'next/link';

import {
  Breadcrumbs,
  CtaBanner,
  FaqSection,
  Section,
  SectionHeading,
} from '@/components/marketing/primitives';
import { Badge } from '@/components/ui/feedback';
import { BlogBody } from '@/components/blog/BlogBody';
import { JsonLd } from '@/components/seo/JsonLd';
import { PostCard } from '@/components/blog/PostCard';
import { TemplateGrid } from '@/components/marketing/TemplateStrip';
import {
  blogPath,
  blogRoot,
  categorySlug,
  formatPostDate,
  getPostWordCount,
  getTableOfContents,
  postLocale,
} from '@/lib/blog';
import { getBlog } from '@/lib/blog-live';
import { atsSafeTemplates, templatesByCategory } from '@/lib/cv/template-registry';
import { blogCopy } from '@/lib/i18n/blog-copy';
import { articleSchema } from '@/lib/seo/schema';
import { site } from '@/lib/site';
import type { BlogPost } from '@/types/blog';
import type { Locale } from '@/lib/i18n/locales';
import type { TemplateDefinition } from '@/types/cv';

/**
 * One article, in whatever language it was written in.
 *
 * This is the whole page below the metadata, shared by `/blog/[slug]` and
 * `/fr/blog/[slug]`. Those routes exist separately because each language's blog sits
 * under a different path — and because Next resolves `generateStaticParams` per route —
 * but the markup is identical, so it lives here rather than being copied. The alternative
 * was two four-hundred-line files, which is two places to fix every change and one place
 * to forget.
 *
 * Everything locale-specific is read off the post: `postLocale()` gives the language,
 * `blogCopy()` the labels, and `blogPath()` the links. Nothing here takes a locale
 * argument, so a route cannot render a French article with English chrome by passing the
 * wrong one.
 */

type PickKey = 'ats' | 'technology' | 'senior' | 'first' | 'international' | 'default';

/**
 * Which template strip belongs under this article, from its own tags and category.
 *
 * One function covering every language: the tag vocabularies differ ("Students",
 * "Étudiants", "Berufseinstieg"), but they map onto the same six answers, and splitting it
 * per language would mean an article tagged in one language quietly falling through to the
 * default strip.
 */
function pickKeyFor(post: BlogPost): PickKey {
  const tags = new Set(post.tags);

  if (post.category === 'ATS & applications' || tags.has('ATS')) return 'ats';
  if (tags.has('Software engineering') || tags.has('Technical CV')) return 'technology';
  if (tags.has('Management') || tags.has('Executive') || tags.has('Leadership')) return 'senior';
  if (
    tags.has('Students') ||
    tags.has('Graduates') ||
    tags.has('First CV') ||
    tags.has('Alternance') ||
    tags.has('Étudiants') ||
    tags.has('Premier CV') ||
    tags.has('Berufseinstieg') ||
    tags.has('Ausbildung')
  ) {
    return 'first';
  }
  if (
    post.category === 'International' ||
    tags.has('Country conventions') ||
    tags.has('International') ||
    tags.has('CV français') ||
    tags.has('Bewerbung in Deutschland')
  ) {
    return 'international';
  }
  return 'default';
}

const TEMPLATES_FOR: Record<PickKey, () => TemplateDefinition[]> = {
  ats: () => atsSafeTemplates(5).slice(0, 4),
  technology: () => templatesByCategory('technology').slice(0, 4),
  senior: () => templatesByCategory('corporate').slice(0, 4),
  first: () => templatesByCategory('ats').slice(0, 4),
  international: () => templatesByCategory('classic').slice(0, 4),
  default: () => templatesByCategory('modern').slice(0, 4),
};

type PickCopy = Record<PickKey, { title: string; description: string }>;

const PICK_COPY: Partial<Record<Locale, PickCopy>> = {
  en: {
    ats: {
      title: 'Layouts built to be parsed correctly',
      description:
        'Single-column, real headings, no tables and no text inside images — the designs that come back out of an applicant tracking system in the order you wrote them.',
    },
    technology: {
      title: 'Templates with room for a stack and side projects',
      description:
        'Engineering layouts that give projects, tooling and open-source work their own space without turning the document into a keyword dump.',
    },
    senior: {
      title: 'Templates for senior and executive CVs',
      description:
        'Restrained, structured designs that put scope, budget and outcomes above decoration — drawn for readers who judge a CV on rigour first.',
    },
    first: {
      title: 'Templates for a first CV',
      description:
        'Plain, generous layouts that read well when your education section is longer than your experience section — and that survive a university careers portal.',
    },
    international: {
      title: 'Templates that travel well',
      description:
        'Conventional formats that read as normal in most markets, on A4 or US Letter, with the photo slot switched on or off per application.',
    },
    default: {
      title: 'Templates to write this into',
      description:
        'Contemporary layouts with room to breathe and a single accent colour. The safest starting point when you are not sure what your industry expects.',
    },
  },
  fr: {
    ats: {
      title: 'Des mises en page conçues pour être lues par un logiciel',
      description:
        'Une colonne, des intitulés en texte réel, ni tableau ni texte dans une image — les modèles qui ressortent d’un logiciel de candidature dans l’ordre où vous les avez écrits.',
    },
    technology: {
      title: 'Des modèles qui laissent la place aux projets et aux technologies',
      description:
        'Des mises en page qui donnent aux projets, aux outils et aux contributions open source leur propre espace, sans transformer le document en liste de mots-clés.',
    },
    senior: {
      title: 'Des modèles pour un CV de cadre',
      description:
        'Des designs sobres et structurés qui mettent le périmètre, le budget et les résultats avant la décoration — pour des lecteurs qui jugent d’abord la rigueur.',
    },
    first: {
      title: 'Des modèles pour un premier CV',
      description:
        'Des mises en page simples et aérées, qui tiennent debout quand la formation occupe plus de place que l’expérience — et qui passent dans un portail de candidature.',
    },
    international: {
      title: 'Des modèles qui passent les frontières',
      description:
        'Des formats conventionnels qui se lisent comme normaux sur la plupart des marchés, en A4 ou US Letter, avec l’emplacement photo activé ou non selon la candidature.',
    },
    default: {
      title: 'Des modèles pour écrire tout cela',
      description:
        'Des mises en page actuelles, aérées, avec une seule couleur d’accent. Le point de départ le plus sûr quand on ne sait pas ce que le secteur attend.',
    },
  },
  de: {
    ats: {
      title: 'Layouts, die eine Bewerbungssoftware sauber liest',
      description:
        'Eine Spalte, echte Überschriften, keine Tabellen und kein Text in Bildern — Vorlagen, die aus einem Bewerbermanagementsystem in der Reihenfolge herauskommen, in der Sie sie geschrieben haben.',
    },
    technology: {
      title: 'Vorlagen mit Platz für Tech-Stack und Projekte',
      description:
        'Layouts für technische Profile, die Projekten, Werkzeugen und Open-Source-Arbeit eigenen Raum geben, ohne das Dokument in eine Stichwortliste zu verwandeln.',
    },
    senior: {
      title: 'Vorlagen für Führungskräfte',
      description:
        'Zurückhaltende, strukturierte Designs, die Verantwortung, Budget und Ergebnisse vor Dekoration stellen — für Leser, die einen Lebenslauf zuerst nach Sorgfalt beurteilen.',
    },
    first: {
      title: 'Vorlagen für den ersten Lebenslauf',
      description:
        'Schlichte, luftige Layouts, die auch dann gut wirken, wenn die Ausbildung mehr Platz einnimmt als die Berufserfahrung — und die ein Bewerbungsportal unbeschadet übersteht.',
    },
    international: {
      title: 'Vorlagen, die über Grenzen funktionieren',
      description:
        'Konventionelle Formate, die auf den meisten Märkten normal wirken, in A4 oder US Letter, mit Fotofeld je nach Bewerbung an oder aus.',
    },
    default: {
      title: 'Vorlagen, um das umzusetzen',
      description:
        'Zeitgemäße Layouts mit Luft und einer einzigen Akzentfarbe. Der sicherste Ausgangspunkt, wenn Sie nicht wissen, was Ihre Branche erwartet.',
    },
  },
};

export async function ArticlePage({ post }: { post: BlogPost }) {
  // The merged collection, so admin articles appear in "keep reading" and related lists.
  const blog = await getBlog();
  const locale = postLocale(post);
  const copy = blogCopy(locale);
  const root = blogRoot(locale);

  const toc = getTableOfContents(post);
  const { previous, next } = blog.getAdjacentPosts(post.slug);
  const related = blog.getRelatedPosts(post.slug, 3);
  const updated = post.updatedAt !== post.publishedAt;

  const key = pickKeyFor(post);
  const pickCopy = (PICK_COPY[locale] ?? PICK_COPY.en!)[key];
  const templates = TEMPLATES_FOR[key]();

  return (
    <>
      <Section size="sm">
        <Breadcrumbs
          items={[
            { name: copy.homeLabel, path: copy.homePath },
            { name: copy.blogLabel, path: root },
            { name: post.title, path: blogPath(post) },
          ]}
        />

        <div className="max-w-3xl">
          <Link
            href={`${root}?category=${categorySlug(post.category)}`}
            className="inline-flex rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
          >
            <Badge tone="brand">{post.category}</Badge>
          </Link>

          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-balance text-ink-950 sm:text-5xl">
            {post.title}
          </h1>

          <p className="mt-4 text-lg leading-relaxed text-pretty text-ink-700">
            {post.description}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-3 border-y border-ink-200 py-4">
            <span
              aria-hidden
              className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-50 text-sm font-bold text-brand-700 ring-1 ring-brand-100"
            >
              {post.author.avatarInitials}
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-ink-950">{post.author.name}</p>
              <p className="text-[13px] text-ink-500">{post.author.role}</p>
            </div>
            <dl className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[13px] text-ink-500 sm:ml-auto">
              <div className="flex gap-1.5">
                <dt>{copy.published}</dt>
                <dd className="font-medium text-ink-700">
                  <time dateTime={post.publishedAt}>
                    {formatPostDate(post.publishedAt, locale)}
                  </time>
                </dd>
              </div>
              {updated ? (
                <div className="flex gap-1.5">
                  <dt>{copy.updated}</dt>
                  <dd className="font-medium text-ink-700">
                    <time dateTime={post.updatedAt}>{formatPostDate(post.updatedAt, locale)}</time>
                  </dd>
                </div>
              ) : null}
              <div className="flex gap-1.5">
                <dt className="sr-only">{copy.readingTimeLabel}</dt>
                <dd className="font-medium text-ink-700">{copy.minRead(post.readingMinutes)}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-14">
          <article>
            <BlogBody blocks={post.body} />

            {post.tags.length > 0 ? (
              <div className="mt-12 max-w-3xl border-t border-ink-200 pt-6">
                <h2 className="text-sm font-bold tracking-wide text-ink-950 uppercase">
                  {copy.topics}
                </h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full bg-ink-100 px-3 py-1 text-[13px] font-medium text-ink-700"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </article>

          {toc.length > 0 ? (
            <aside className="hidden lg:block">
              <nav
                aria-labelledby="article-toc-heading"
                className="lg:sticky lg:top-24 rounded-xl border border-ink-200 bg-white p-5"
              >
                <h2
                  id="article-toc-heading"
                  className="text-sm font-bold tracking-wide text-ink-950 uppercase"
                >
                  {copy.onThisPage}
                </h2>
                <ol className="mt-3 flex flex-col gap-2 text-[13px] leading-snug">
                  {toc.map((entry, index) => (
                    <li key={entry.id} className="flex gap-2">
                      <span className="tabular-nums text-ink-400">{index + 1}.</span>
                      <a
                        href={`#${entry.id}`}
                        className="text-ink-600 underline-offset-2 transition-colors hover:text-brand-700 hover:underline"
                      >
                        {entry.text}
                      </a>
                    </li>
                  ))}
                </ol>
                <p className="mt-4 border-t border-ink-100 pt-3 text-2xs text-ink-500">
                  {copy.minRead(post.readingMinutes)} · {copy.sectionCount(toc.length)}
                </p>
              </nav>
            </aside>
          ) : null}
        </div>
      </Section>

      {post.faq && post.faq.length > 0 ? (
        <Section tone="muted">
          <FaqSection
            entries={post.faq}
            title={copy.faqTitle}
            description={copy.faqDescription}
          />
        </Section>
      ) : null}

      {previous || next ? (
        <Section size="sm">
          <nav aria-label={copy.keepReading} className="max-w-3xl">
            <h2 className="text-sm font-bold tracking-wide text-ink-950 uppercase">
              {copy.keepReading}
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {previous ? (
                <Link
                  href={blogPath(previous)}
                  rel="prev"
                  className="group flex flex-col rounded-xl border border-ink-200 bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-card"
                >
                  <span className="text-2xs font-bold tracking-[0.12em] text-ink-500 uppercase">
                    {copy.previous}
                  </span>
                  <span className="mt-1.5 text-sm font-semibold text-ink-950 group-hover:text-brand-700">
                    {previous.title}
                  </span>
                </Link>
              ) : null}
              {next ? (
                <Link
                  href={blogPath(next)}
                  rel="next"
                  className="group flex flex-col rounded-xl border border-ink-200 bg-white p-4 text-right transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-card sm:col-start-2"
                >
                  <span className="text-2xs font-bold tracking-[0.12em] text-ink-500 uppercase">
                    {copy.next}
                  </span>
                  <span className="mt-1.5 text-sm font-semibold text-ink-950 group-hover:text-brand-700">
                    {next.title}
                  </span>
                </Link>
              ) : null}
            </div>
          </nav>
        </Section>
      ) : null}

      {templates.length > 0 ? (
        <Section tone="muted">
          <SectionHeading
            align="left"
            as="h2"
            eyebrow={copy.practiceEyebrow}
            title={pickCopy.title}
            description={pickCopy.description}
          />
          <TemplateGrid templates={templates} className="mt-8" columns={4} />
          <p className="mt-6 text-sm text-ink-600">
            <Link
              href={copy.templatesPath}
              className="font-medium text-brand-700 underline underline-offset-2 hover:text-brand-800"
            >
              {copy.browseTemplates}
            </Link>{' '}
            — {copy.browseTemplatesTail}
          </p>
        </Section>
      ) : null}

      {related.length > 0 ? (
        <Section>
          <SectionHeading
            align="left"
            as="h2"
            eyebrow={copy.relatedEyebrow}
            title={copy.relatedTitle}
            description={copy.relatedDescription}
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <PostCard key={item.slug} post={item} />
            ))}
          </div>
        </Section>
      ) : null}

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

      <JsonLd
        nodes={[
          articleSchema({
            title: post.title,
            description: post.description,
            path: blogPath(post),
            publishedAt: post.publishedAt,
            updatedAt: post.updatedAt,
            authorName: post.author.name,
            wordCount: getPostWordCount(post),
            keywords: post.tags,
          }),
        ]}
      />
    </>
  );
}
