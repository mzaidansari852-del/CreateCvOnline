/**
 * Locales, and the map between the paths that mean the same thing.
 *
 * ## Why this exists at all
 *
 * The audit recorded that "the i18n architecture already exists". It does not. There was a
 * `locale` field on the user profile, unused by anything that renders, and `lang="en"`
 * hardcoded in the root layout. Nothing else — no routing, no dictionaries, no `hreflang`.
 * This file is the architecture, built from nothing, and it is worth saying so plainly
 * because the next person will otherwise go looking for the rest of it.
 *
 * ## Why a path map rather than a prefix
 *
 * The cheap way to add a language is `/fr/templates` — the English route with a prefix on
 * the front. It is also the wrong way here, because the whole reason to build a French
 * site is that `modèle de CV` is a term with demand and no strong incumbent. A URL that
 * says `templates` to a French searcher throws away the one signal the page had.
 *
 * So each localised page declares its own path, and the pairing between them lives here.
 * That pairing is what makes `hreflang` reciprocal *by construction* rather than by
 * remembering: `alternatesFor()` reads the same map from either side, so a page cannot
 * point at a translation that does not point back. Google ignores non-reciprocal
 * annotations entirely, which is the failure mode that looks like it is working.
 */

export const LOCALES = ['en', 'fr', 'de', 'nl'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALE_META: Record<
  Locale,
  {
    /** BCP-47 tag for `lang`, `hreflang` and `Intl`. */
    tag: string;
    /** Open Graph wants `fr_FR`, not `fr`. */
    ogLocale: string;
    /** Endonym — what speakers of the language call it, for the language switcher. */
    label: string;
    /** URL prefix. Empty for the default locale: `/pricing`, not `/en/pricing`. */
    prefix: string;
  }
> = {
  en: { tag: 'en', ogLocale: 'en_US', label: 'English', prefix: '' },
  fr: { tag: 'fr', ogLocale: 'fr_FR', label: 'Français', prefix: '/fr' },
  de: { tag: 'de', ogLocale: 'de_DE', label: 'Deutsch', prefix: '/de' },
  nl: { tag: 'nl', ogLocale: 'nl_NL', label: 'Nederlands', prefix: '/nl' },
};

/**
 * The set of addresses one page has, keyed by language.
 *
 * English is mandatory and every other language is optional, which is the shape the site
 * actually has rather than the shape it would have if translation finished all at once.
 * The previous type was `Record<Locale, string>` — every language, always — and it forced
 * a choice between two bad options for a page translated into some languages but not all:
 * leave it out of the map entirely and lose the `hreflang` pairing it *had* earned, or
 * invent a path for the missing language and emit an annotation pointing at a 404.
 *
 * Google's handling of the second one is the reason this matters. A cluster containing a
 * broken or non-reciprocal annotation is discarded *as a cluster* — the working pairs in
 * it stop counting too. So one placeholder Dutch URL on the CV-builder page would take
 * the genuine English/French pairing down with it.
 */
export type PathGroup = Partial<Record<Locale, string>> & { en: string };

/** The languages a group actually publishes, in `LOCALES` order. */
export function localesIn(group: PathGroup): Locale[] {
  return LOCALES.filter((locale) => typeof group[locale] === 'string');
}

/**
 * Pages that exist in both languages, keyed by the English path.
 *
 * Only the pages that are actually translated belong here. An entry for a page that does
 * not exist in French produces an `hreflang` pointing at a 404, which is worse than no
 * annotation at all — so this map grows one line at a time as pages are written, and the
 * test suite checks every path in it actually resolves.
 */
export const TRANSLATED_PATHS: Record<string, PathGroup> = {
  '/': { en: '/', fr: '/fr', de: '/de', nl: '/nl' },
  '/templates': {
    en: '/templates',
    fr: '/fr/modeles-de-cv',
    de: '/de/lebenslauf-vorlagen',
    nl: '/nl/cv-sjablonen',
  },
  '/pricing': { en: '/pricing', fr: '/fr/tarifs', de: '/de/preise', nl: '/nl/prijzen' },
  '/templates/modern': {
    en: '/templates/modern',
    fr: '/fr/modeles-de-cv/moderne',
    de: '/de/lebenslauf-vorlagen/modern',
    nl: '/nl/cv-sjablonen/modern',
  },
  '/templates/corporate': {
    en: '/templates/corporate',
    fr: '/fr/modeles-de-cv/entreprise',
    de: '/de/lebenslauf-vorlagen/business',
    nl: '/nl/cv-sjablonen/zakelijk',
  },
  '/templates/creative': {
    en: '/templates/creative',
    fr: '/fr/modeles-de-cv/creatif',
    de: '/de/lebenslauf-vorlagen/kreativ',
    nl: '/nl/cv-sjablonen/creatief',
  },
  '/templates/technology': {
    en: '/templates/technology',
    fr: '/fr/modeles-de-cv/informatique',
    de: '/de/lebenslauf-vorlagen/it',
    nl: '/nl/cv-sjablonen/it',
  },
  '/templates/classic': {
    en: '/templates/classic',
    fr: '/fr/modeles-de-cv/classique',
    de: '/de/lebenslauf-vorlagen/klassisch',
    nl: '/nl/cv-sjablonen/klassiek',
  },
  '/templates/ats': {
    en: '/templates/ats',
    fr: '/fr/modeles-de-cv/ats',
    de: '/de/lebenslauf-vorlagen/ats',
    nl: '/nl/cv-sjablonen/ats',
  },

  /*
   * The commercial landing pages, English and French only.
   *
   * These are the pages that carry buying intent — `créer un CV en ligne`,
   * `Lebenslauf erstellen`, `CV gratuit`, `Lebenslauf Muster` — and they are the reason
   * `PathGroup` allows a missing language.
   *
   * All four languages now, which was not true when this comment was first written and is
   * the reason it is worth keeping: the map went from two languages to three to four on
   * these entries, one key at a time, and nothing outside it changed at any step. `hreflang`,
   * the sitemap, the language switcher and the footers all widened on their own because they
   * read the map rather than a list of their own.
   *
   * `PathGroup` still allows a missing language, and it should stay that way. The next page
   * written in one language before the others needs somewhere to say so.
   */
  '/cv-builder': {
    en: '/cv-builder',
    fr: '/fr/creer-un-cv',
    de: '/de/lebenslauf-erstellen',
    nl: '/nl/cv-maken',
  },
  '/cv-maker': {
    en: '/cv-maker',
    fr: '/fr/faire-un-cv',
    de: '/de/lebenslauf-schreiben',
    nl: '/nl/cv-schrijven',
  },
  '/create-cv-online': {
    en: '/create-cv-online',
    fr: '/fr/cv-en-ligne',
    de: '/de/lebenslauf-online',
    nl: '/nl/cv-online',
  },
  '/cv-templates': {
    en: '/cv-templates',
    fr: '/fr/exemples-de-cv',
    de: '/de/lebenslauf-muster',
    nl: '/nl/cv-voorbeelden',
  },
  '/ats-cv': { en: '/ats-cv', fr: '/fr/cv-ats', de: '/de/ats-lebenslauf', nl: '/nl/ats-cv' },
  '/free-cv-builder': {
    en: '/free-cv-builder',
    fr: '/fr/cv-gratuit',
    de: '/de/lebenslauf-kostenlos',
    nl: '/nl/gratis-cv',
  },
  '/features': {
    en: '/features',
    fr: '/fr/fonctionnalites',
    de: '/de/funktionen',
    nl: '/nl/functies',
  },
  /*
   * The AI writer, in four languages.
   *
   * The slugs are the search term in each language rather than a translation of the English
   * one: somebody in Lyon types `cv avec IA`, not `constructeur de CV IA`. That is the whole
   * reason these paths are a table instead of a prefix — a URL that reads as a translation is
   * a URL nobody searched for.
   */
  /*
   * Import, in four languages.
   *
   * `importer un CV` and `Lebenslauf importieren` are what somebody types when they already
   * have the document and want it somewhere else — a different intent from `créer un CV`,
   * and a far less contested one, because it is asked by people mid-task rather than people
   * shopping.
   */
  '/import-cv': {
    en: '/import-cv',
    fr: '/fr/importer-un-cv',
    de: '/de/lebenslauf-importieren',
    nl: '/nl/cv-importeren',
  },
  '/ai-cv-builder': {
    en: '/ai-cv-builder',
    fr: '/fr/cv-avec-ia',
    de: '/de/lebenslauf-mit-ki',
    nl: '/nl/cv-met-ai',
  },
  '/faq': { en: '/faq', fr: '/fr/faq', de: '/de/faq', nl: '/nl/veelgestelde-vragen' },
  '/about': { en: '/about', fr: '/fr/a-propos', de: '/de/ueber-uns', nl: '/nl/over-ons' },
  '/contact': { en: '/contact', fr: '/fr/contact', de: '/de/kontakt', nl: '/nl/contact' },
  '/privacy': {
    en: '/privacy',
    fr: '/fr/confidentialite',
    de: '/de/datenschutz',
    nl: '/nl/privacy',
  },
  '/terms': {
    en: '/terms',
    fr: '/fr/conditions-generales',
    de: '/de/agb',
    nl: '/nl/voorwaarden',
  },
  '/cookies': {
    en: '/cookies',
    fr: '/fr/cookies',
    de: '/de/cookies',
    nl: '/nl/cookies',
  },
  /*
   * The blog *index*: `/blog`, `/fr/blog` and `/de/ratgeber`.
   *
   * The indexes are genuine equivalents — each is "the CV advice section" for its
   * language — so the pairing is honest and the language switcher should offer it. German
   * sits at `ratgeber` rather than `blog` because that is the word German readers search.
   *
   * The articles underneath them are not paired and must not be. They are not
   * translations: `photo-sur-cv` exists because the answer in France differs from the
   * answer in London, and there is no English article making the same argument. An
   * `hreflang` claiming otherwise would point at an approximation, which is the failure
   * this file keeps warning about.
   */
  '/blog': { en: '/blog', fr: '/fr/blog', de: '/de/ratgeber' },
  /*
   * ── Deliberately absent ──────────────────────────────────────────────────────
   *
   * `/resume-builder`, `/resume-maker`, `/resume-templates`, `/resume-examples` and
   * `/ats-resume` are English-only and should stay that way. They are not pages we have not
   * got round to: they are about the *US resume*, and they say so — Letter paper, one page,
   * no photograph, no date of birth, and an explicit section on how a resume differs from a
   * CV.
   *
   * Translating them would be actively wrong in three ways. It would explain American
   * conventions to someone applying in France or Germany; it would duplicate
   * `/fr/creer-un-cv`, `/de/lebenslauf-erstellen` and `/nl/cv-maken`, which already cover
   * the document those readers are actually writing; and the two sets would then compete for
   * the same queries, because `resume` is not a word French, German or Dutch speakers search
   * for — they search for `CV`, `Lebenslauf` and `cv`.
   *
   * This is recorded here rather than left implicit because the absence looks exactly like
   * an oversight from the outside: nine English-only routes in a table where everything else
   * has four languages. Five of them are a decision.
   *
   * The other three — `/professional-cv`, `/cv-examples` and `/cv-for`, plus their
   * twenty-five dynamic children — are an open question rather than a decision. They are the
   * long-form editorial content, they are read-and-leave traffic, and their commercial
   * ground is already covered in all four languages by the pages above.
   *
   * `/blog` was on that list until French editorial started. Its index is now paired
   * above; its articles are written per market rather than translated, so they stay
   * unpaired by design.
   */
  '/refund-policy': {
    en: '/refund-policy',
    fr: '/fr/remboursement',
    de: '/de/rueckerstattung',
    nl: '/nl/terugbetaling',
  },
};

/** Every path in the map, from either side, so a lookup works in both directions. */
const BY_PATH = new Map<string, PathGroup>();
for (const group of Object.values(TRANSLATED_PATHS)) {
  for (const locale of localesIn(group)) BY_PATH.set(normalisePath(group[locale]!), group);
}

/**
 * Where a template's detail page lives, per language.
 *
 * The template slugs themselves are not translated — `modern-professional` is the product's
 * name for the design, and inventing a French slug for each of sixty-one would mean two
 * sets of identifiers to keep in step for no search gain, since nobody queries a template
 * by its slug. What is translated is the segment above them, which is the part carrying
 * `modèle de CV`.
 */
export function templatePath(slug: string, locale: Locale): string {
  return `${TEMPLATE_ROOT[locale]}/${slug}`;
}

/** The segment each language puts its templates under. */
export const TEMPLATE_ROOT: Record<Locale, string> = {
  en: '/templates',
  fr: '/fr/modeles-de-cv',
  de: '/de/lebenslauf-vorlagen',
  nl: '/nl/cv-sjablonen',
};

/** Trailing slashes and casing are not meaningful here; `/fr/` and `/fr` are one page. */
export function normalisePath(path: string): string {
  const withSlash = path.startsWith('/') ? path : `/${path}`;
  const trimmed = withSlash.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

/** The locale a path belongs to, read from its prefix. */
export function localeOf(path: string): Locale {
  const normalised = normalisePath(path);
  for (const locale of LOCALES) {
    const { prefix } = LOCALE_META[locale];
    if (prefix && (normalised === prefix || normalised.startsWith(`${prefix}/`))) return locale;
  }
  return DEFAULT_LOCALE;
}

/**
 * The other language versions of this page, including itself.
 *
 * Returns `null` when the page is not translated. That is the common case and it must stay
 * cheap to express: an untranslated page should carry no `hreflang` at all rather than one
 * that claims a French version exists.
 */
export function alternatesFor(path: string): PathGroup | null {
  const normalised = normalisePath(path);
  const listed = BY_PATH.get(normalised);
  if (listed) return listed;

  /*
   * Template detail pages, by rule rather than by sixty-one table rows.
   *
   * Writing them out would mean this file importing the registry, and the registry reaches
   * `templates.generated`, which imports all sixty-one CV components — a dependency this
   * module must not have, because `SiteHeader` is a client component and imports it.
   *
   * The rule cannot produce an `hreflang` to a 404 in practice: both routes call
   * `notFound()` for a slug they do not recognise, so an unknown slug never renders a page
   * that could emit one.
   */
  for (const root of Object.values(TEMPLATE_ROOT)) {
    const match = normalised.startsWith(`${root}/`) ? normalised.slice(root.length + 1) : null;
    if (!match || match.includes('/')) continue;
    if (RESERVED_SLUGS.has(match)) return null;
    return {
      en: templatePath(match, 'en'),
      fr: templatePath(match, 'fr'),
      de: templatePath(match, 'de'),
      nl: templatePath(match, 'nl'),
    };
  }
  return null;
}

/**
 * Slugs that belong to a category page rather than a template, in any language.
 *
 * One flat set rather than one per language, because the rule above only needs to know
 * "is this segment a template slug", and a category slug from any language answers no.
 */
const RESERVED_SLUGS = new Set([
  'modern',
  'corporate',
  'creative',
  'technology',
  'classic',
  'ats',
  'moderne',
  'entreprise',
  'creatif',
  'informatique',
  'classique',
  'business',
  'kreativ',
  'it',
  'klassisch',
  'zakelijk',
  'creatief',
  'klassiek',
]);
