import { DEFAULT_LOCALE, type Locale } from '@/lib/i18n/locales';

/**
 * The blog's chrome, per language.
 *
 * Everything on an article page that is not the article: breadcrumb labels, the
 * "Published / Updated / 7 min read" strip, the contents sidebar, the keep-reading
 * navigation and the closing call to action.
 *
 * It lives here rather than inside the route because there is now more than one route
 * rendering the same page — `/blog/[slug]` and `/fr/blog/[slug]` — and a label that exists
 * in two files is a label that gets changed in one of them. `ArticlePage` takes one of
 * these objects and renders the rest.
 *
 * Only the languages with articles are filled in. `blogCopy()` falls back to English, so a
 * German article added before its translations still renders rather than crashing on an
 * undefined label.
 */
export interface BlogChrome {
  /** Breadcrumb root — "Home" and the blog index, with the paths they point at. */
  homeLabel: string;
  homePath: string;
  blogLabel: string;
  /** The article metadata strip. */
  published: string;
  updated: string;
  readingTimeLabel: string;
  minRead: (minutes: number) => string;
  topics: string;
  /** Contents sidebar. */
  onThisPage: string;
  sectionCount: (count: number) => string;
  /** FAQ block, shown only when the article carries one. */
  faqTitle: string;
  faqDescription: string;
  /** Previous / next navigation. */
  keepReading: string;
  previous: string;
  next: string;
  /** The template strip under the article. */
  practiceEyebrow: string;
  templatesPath: string;
  browseTemplates: string;
  browseTemplatesTail: string;
  /** Related reading. */
  relatedEyebrow: string;
  relatedTitle: string;
  relatedDescription: string;
  /** Closing call to action. */
  ctaTitle: string;
  ctaDescription: string;
  ctaPrimaryLabel: string;
  ctaSecondaryHref: string;
  ctaSecondaryLabel: string;
  ctaNote: (siteName: string) => string;
}

const en: BlogChrome = {
  homeLabel: 'Home',
  homePath: '/',
  blogLabel: 'Blog',
  published: 'Published',
  updated: 'Updated',
  readingTimeLabel: 'Reading time',
  minRead: (minutes) => `${minutes} min read`,
  topics: 'Topics',
  onThisPage: 'On this page',
  sectionCount: (count) => `${count} sections`,
  faqTitle: 'Questions this raises',
  faqDescription: 'The follow-ups readers send us most often about this topic.',
  keepReading: 'Keep reading',
  previous: '← Previous',
  next: 'Next →',
  practiceEyebrow: 'Put it into practice',
  templatesPath: '/templates',
  browseTemplates: 'Browse every template',
  browseTemplatesTail:
    'you can switch design at any point without losing a word you have written.',
  relatedEyebrow: 'Related reading',
  relatedTitle: 'Guides that go with this one',
  relatedDescription: 'Chosen for what they add rather than for how recent they are.',
  ctaTitle: 'Now write the CV',
  ctaDescription:
    'Open the editor with a template already applied, work through your history section by section, and download a PDF when it reads the way you want it to.',
  ctaPrimaryLabel: 'Start your CV — free',
  ctaSecondaryHref: '/cv-builder',
  ctaSecondaryLabel: 'See how the builder works',
  ctaNote: (siteName) => `${siteName} is free to start — no credit card, and the PDF download is included.`,
};

const fr: BlogChrome = {
  homeLabel: 'Accueil',
  homePath: '/fr',
  blogLabel: 'Conseils CV',
  published: 'Publié le',
  updated: 'Mis à jour le',
  readingTimeLabel: 'Temps de lecture',
  minRead: (minutes) => `${minutes} min de lecture`,
  topics: 'Sujets',
  onThisPage: 'Sur cette page',
  sectionCount: (count) => `${count} sections`,
  faqTitle: 'Les questions que cela soulève',
  faqDescription: 'Les points sur lesquels les lecteurs nous écrivent le plus souvent.',
  keepReading: 'À lire ensuite',
  previous: '← Précédent',
  next: 'Suivant →',
  practiceEyebrow: 'Passer à la pratique',
  templatesPath: '/fr/modeles-de-cv',
  browseTemplates: 'Voir tous les modèles',
  browseTemplatesTail:
    'vous pouvez changer de design à tout moment sans perdre une ligne de ce que vous avez écrit.',
  relatedEyebrow: 'À lire également',
  relatedTitle: 'Les guides qui complètent celui-ci',
  relatedDescription: 'Choisis pour ce qu’ils ajoutent, pas pour leur date de publication.',
  ctaTitle: 'Passez à l’écriture',
  ctaDescription:
    'Ouvrez l’éditeur avec un modèle déjà appliqué, reprenez votre parcours section par section, et téléchargez le PDF quand il se lit comme vous le vouliez.',
  ctaPrimaryLabel: 'Créer mon CV — gratuit',
  ctaSecondaryHref: '/fr/creer-un-cv',
  ctaSecondaryLabel: 'Voir comment ça marche',
  ctaNote: (siteName) => `${siteName} est gratuit pour commencer — sans carte bancaire, et le PDF est inclus.`,
};

const BLOG_COPY: Partial<Record<Locale, BlogChrome>> = { en, fr };

/** The chrome for one language, falling back to English where a language has none yet. */
export function blogCopy(locale: Locale): BlogChrome {
  return BLOG_COPY[locale] ?? BLOG_COPY[DEFAULT_LOCALE]!;
}
