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
import { getAllCategories, getAllPosts, getPostsByCategory, resolveCategory } from '@/lib/blog';
import { itemListSchema } from '@/lib/seo/schema';
import { pageMetadata } from '@/lib/seo/metadata';
import { site } from '@/lib/site';
import { cn } from '@/lib/utils/cn';
import type { BlogPost } from '@/types/blog';

/**
 * The French blog index.
 *
 * Same shape as `/blog` — category filtering through `?category=…` rather than client
 * state, so every filtered view has a crawlable address and the page stays a server
 * component — but scoped to French articles, which is the whole point: every listing call
 * below passes `'fr'`, and without that the French index would quietly list ten English
 * guides.
 *
 * These articles are not translations of the English ones and carry no `hreflang` to
 * them. They exist because the French-language queries this site targets are far less
 * contested than their English equivalents, and because the answers genuinely differ —
 * the photo, the état civil and the one-page rule are all different questions in France.
 */

type SearchParams = Record<string, string | string[] | undefined>;

function firstValue(value: string | string[] | undefined): string {
  const raw = Array.isArray(value) ? value[0] : value;
  return typeof raw === 'string' ? raw.trim() : '';
}

function categoryHref(slug: string | null): string {
  return slug ? `/fr/blog?category=${slug}` : '/fr/blog';
}

const BASE_DESCRIPTION =
  'Des guides pratiques pour écrire un CV qui se lit : structure, formulation, logiciels de candidature et conventions du marché français, à chaque étape du parcours.';

export async function generateMetadata(props: {
  searchParams: Promise<SearchParams>;
}): Promise<Metadata> {
  const requested = firstValue((await props.searchParams).category);
  const category = resolveCategory(requested, 'fr');

  if (!requested) {
    return pageMetadata({
      title: 'Conseils CV',
      description: BASE_DESCRIPTION,
      path: '/fr/blog',
      locale: 'fr',
      keywords: [
        'conseils cv',
        'comment faire un cv',
        'rédiger un cv',
        'cv français',
        'exemple de cv',
      ],
    });
  }

  if (!category) {
    return pageMetadata({
      title: 'Conseils CV',
      description: BASE_DESCRIPTION,
      path: '/fr/blog',
      locale: 'fr',
      // Une catégorie inconnue est une impasse, pas une page à indexer.
      noindex: true,
    });
  }

  const posts = getPostsByCategory(category.slug, 'fr');
  return pageMetadata({
    title: `${category.name} — conseils CV`,
    description: `${posts.length} ${posts.length === 1 ? 'guide pratique' : 'guides pratiques'} sur « ${category.name.toLowerCase()} », écrits et tenus à jour par la rédaction ${site.name}.`,
    path: categoryHref(category.slug),
    locale: 'fr',
  });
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

function CategoryChips({ activeSlug }: { activeSlug: string | null }) {
  const categories = getAllCategories('fr');
  const total = getAllPosts('fr').length;

  return (
    <nav aria-label="Filtrer les articles par thème">
      <ul className="flex flex-wrap items-center gap-2">
        <li>
          <Link
            href="/fr/blog"
            className={chipClass(activeSlug === null)}
            aria-current={activeSlug === null ? 'true' : undefined}
          >
            Tous les articles
            <span className="text-2xs opacity-70">{total}</span>
          </Link>
        </li>
        {categories.map((category) => {
          const active = category.slug === activeSlug;
          return (
            <li key={category.slug}>
              <Link
                href={categoryHref(category.slug)}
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

export default async function BlogIndexFrPage(props: { searchParams: Promise<SearchParams> }) {
  const requested = firstValue((await props.searchParams).category);
  const category = resolveCategory(requested, 'fr');

  const posts: BlogPost[] = requested
    ? category
      ? getPostsByCategory(category.slug, 'fr')
      : []
    : getAllPosts('fr');

  const [featured, ...rest] = posts;
  const total = getAllPosts('fr').length;
  const heading = category ? `${category.name}` : 'Conseils CV';

  return (
    <>
      <Section size="sm">
        <Breadcrumbs
          items={[
            { name: 'Accueil', path: '/fr' },
            { name: 'Conseils CV', path: '/fr/blog' },
          ]}
        />

        <SectionHeading
          as="h1"
          align="left"
          eyebrow={`${total} ${total === 1 ? 'guide' : 'guides'} · écrits par la rédaction ${site.name}`}
          title={heading}
          description={
            category ? (
              <p>{`Tout ce que nous avons publié sur « ${category.name.toLowerCase()} ». Chaque guide est écrit à partir de pratiques de recrutement réelles, et chaque affirmation sur la mise en page est vérifiable dans les modèles.`}</p>
            ) : (
              <>
                <p>
                  Des guides longs et précis sur ce que les candidats ratent vraiment : à
                  quoi sert une accroche, comment chiffrer un résultat que vous n’aviez pas
                  mesuré sur le moment, ce qu’un logiciel de candidature fait de votre
                  fichier, et ce qui change quand vous postulez hors de France.
                </p>
                <p className="mt-3">
                  Pas de listes à puces recyclées, pas de « mots qui font mouche », aucune
                  promesse de battre un robot. Filtrez par thème ci-dessous, ou commencez
                  par le guide mis en avant.
                </p>
              </>
            )
          }
        />

        <div className="mt-8">
          <CategoryChips activeSlug={category?.slug ?? null} />
        </div>
      </Section>

      <Section tone="muted" size="sm">
        {posts.length === 0 ? (
          <EmptyState
            title="Aucun article dans ce thème"
            description={`Rien n’est classé sous « ${requested} ». Le thème a peut-être été renommé depuis le lien que vous avez suivi — les sujets que nous traitons sont listés ci-dessus.`}
            action={<ButtonLink href="/fr/blog">Voir tous les articles</ButtonLink>}
            secondaryAction={
              <ButtonLink href="/fr/faq" variant="outline">
                Consulter la FAQ
              </ButtonLink>
            }
          />
        ) : (
          <>
            {featured ? <FeaturedPostCard post={featured} /> : null}

            {rest.length > 0 ? (
              <div className="mt-14">
                <h2 className="text-xl font-bold text-ink-950">
                  {category ? `Toujours sur « ${category.name.toLowerCase()} »` : 'Autres guides'}
                </h2>
                <p className="mt-1.5 text-sm text-ink-600">
                  {rest.length} {rest.length === 1 ? 'article' : 'articles'}, du plus récent au
                  plus ancien.
                </p>
                <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {rest.map((post) => (
                    <PostCard key={post.slug} post={post} />
                  ))}
                </div>
              </div>
            ) : (
              <p className="mt-8 text-sm text-ink-600">
                C’est pour l’instant le seul article classé sous ce thème.{' '}
                <Link
                  href="/fr/blog"
                  className="font-medium text-brand-700 underline underline-offset-2 hover:text-brand-800"
                >
                  Parcourir tous les guides
                </Link>
                .
              </p>
            )}
          </>
        )}
      </Section>

      <Section size="sm">
        <CtaBanner
          title="Lire sur le CV, ce n’est pas en écrire un"
          description="Chaque guide ici est écrit en regard du même éditeur que vous pouvez ouvrir dans trente secondes. Choisissez un modèle, collez ce que vous avez, et corrigez au fil de la lecture."
          primaryLabel="Créer mon CV — gratuit"
          secondaryHref="/fr/modeles-de-cv"
          secondaryLabel="Parcourir les modèles"
          note={`Sans carte bancaire. ${site.name} garde votre CV dans votre compte pour l’adapter à la candidature suivante.`}
        />
      </Section>

      {posts.length > 0 ? (
        <JsonLd
          nodes={[
            itemListSchema(
              posts.map((post) => ({
                name: post.title,
                path: `/fr/blog/${post.slug}`,
                description: post.description,
              })),
              category ? `Blog ${site.name} : ${category.name}` : `Blog ${site.name}`,
            ),
          ]}
        />
      ) : null}
    </>
  );
}
