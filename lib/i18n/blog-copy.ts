import { DEFAULT_LOCALE, type Locale } from '@/lib/i18n/locales';

/**
 * The blog's chrome, per language.
 *
 * Everything on a blog page that is not an article: breadcrumb labels, the
 * "Published / Updated / 7 min read" strip, the contents sidebar, the keep-reading
 * navigation, the index page's intro, filters and empty state, and the closing calls to
 * action.
 *
 * It lives here rather than inside the routes because each page now renders in more than
 * one language from a single component — `ArticlePage` and `BlogIndex` — and a label that
 * exists in several route files is a label that gets changed in one of them. The English
 * and French strings were transcribed verbatim from the pages they replaced; the refactor
 * that moved them here was checked against the live site's rendered text.
 *
 * Only the languages with articles are filled in. `blogCopy()` falls back to English, so an
 * article added before its translations still renders rather than crashing on an
 * undefined label.
 */

/** The index page: `/blog`, `/fr/blog`, `/de/ratgeber`. */
export interface BlogIndexChrome {
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  categoryMetaTitle: (name: string) => string;
  /** Kept under ~160 characters: it is the only sentence a searcher reads before clicking. */
  categoryMetaDescription: (count: number, name: string, siteName: string) => string;
  filterLabel: string;
  allArticles: string;
  eyebrow: (total: number, siteName: string) => string;
  heading: (categoryName: string | null) => string;
  categoryIntro: (name: string) => string;
  intro: [string, string];
  emptyTitle: string;
  emptyDescription: (requested: string) => string;
  emptyAction: string;
  emptySecondaryHref: string;
  emptySecondaryLabel: string;
  moreHeading: (categoryName: string | null) => string;
  moreCount: (count: number) => string;
  onlyOne: (categoryName: string | null) => string;
  browseAll: string;
  ctaTitle: string;
  ctaDescription: string;
  ctaPrimaryLabel: string;
  ctaSecondaryHref: string;
  ctaSecondaryLabel: string;
  ctaNote: (siteName: string) => string;
  itemListName: (categoryName: string | null, siteName: string) => string;
}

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
  index: BlogIndexChrome;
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
  ctaNote: (siteName) =>
    `${siteName} is free to start — no credit card, and the PDF download is included.`,
  index: {
    metaTitle: 'CV and Resume Advice',
    metaDescription:
      'Practical guides on writing a CV that gets read: structure, wording, applicant tracking systems, country conventions and worked examples for every career stage.',
    keywords: [
      'cv advice',
      'how to write a cv',
      'cv tips',
      'resume advice',
      'ats cv guide',
      'cv writing blog',
    ],
    categoryMetaTitle: (name) => `${name} — CV advice`,
    categoryMetaDescription: (count, name, siteName) =>
      `${count} practical ${count === 1 ? 'guide' : 'guides'} on ${name.toLowerCase()}, written by the ${siteName} editorial desk and kept up to date.`,
    filterLabel: 'Filter articles by category',
    allArticles: 'All articles',
    eyebrow: (total, siteName) => `${total} guides · written by the ${siteName} editorial desk`,
    heading: (name) => (name ? `${name} guides` : 'CV and resume advice'),
    categoryIntro: (name) =>
      `Everything we have published on ${name.toLowerCase()}. Each guide is written against real hiring practice rather than recycled advice, and every claim about formatting is one you can check against the templates.`,
    intro: [
      'Long-form, specific guidance on the parts of a CV people actually get wrong: what a summary is for, how to quantify an achievement you did not measure at the time, what an applicant tracking system does with your file, and how the conventions change when you apply abroad.',
      'No listicles, no “power words”, and no promises about beating a robot. Filter by topic below, or start with the featured guide.',
    ],
    emptyTitle: 'No articles in that category',
    emptyDescription: (requested) =>
      `Nothing is filed under “${requested}”. The category may have been renamed since the link you followed was made — the topics we do write about are listed above.`,
    emptyAction: 'Show all articles',
    emptySecondaryHref: '/faq',
    emptySecondaryLabel: 'Read the FAQ instead',
    moreHeading: (name) => (name ? `More on ${name.toLowerCase()}` : 'More guides'),
    moreCount: (count) => `${count} ${count === 1 ? 'article' : 'articles'}, newest first.`,
    onlyOne: (name) => `This is the only article filed under ${name ?? 'this topic'} so far.`,
    browseAll: 'Browse every guide',
    ctaTitle: 'Reading about CVs is not writing one',
    ctaDescription:
      'Every guide here is written against the same editor you can open in the next thirty seconds. Pick a template, paste in what you have, and fix it as you read.',
    ctaPrimaryLabel: 'Start your CV — free',
    ctaSecondaryHref: '/templates',
    ctaSecondaryLabel: 'Browse the templates',
    ctaNote: (siteName) =>
      `No credit card. ${siteName} keeps your CV in your account so you can tailor it for the next application.`,
    itemListName: (name, siteName) => (name ? `${siteName} blog: ${name}` : `${siteName} blog`),
  },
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
  ctaNote: (siteName) =>
    `${siteName} est gratuit pour commencer — sans carte bancaire, et le PDF est inclus.`,
  index: {
    metaTitle: 'Conseils CV',
    metaDescription:
      'Des guides pratiques pour écrire un CV qui se lit : structure, formulation, logiciels de candidature et conventions du marché français, à chaque étape du parcours.',
    keywords: [
      'conseils cv',
      'comment faire un cv',
      'rédiger un cv',
      'cv français',
      'exemple de cv',
    ],
    categoryMetaTitle: (name) => `${name} — conseils CV`,
    categoryMetaDescription: (count, name, siteName) =>
      `${count} ${count === 1 ? 'guide pratique' : 'guides pratiques'} sur « ${name.toLowerCase()} », écrits et tenus à jour par la rédaction ${siteName}.`,
    filterLabel: 'Filtrer les articles par thème',
    allArticles: 'Tous les articles',
    eyebrow: (total, siteName) =>
      `${total} ${total === 1 ? 'guide' : 'guides'} · écrits par la rédaction ${siteName}`,
    heading: (name) => name ?? 'Conseils CV',
    categoryIntro: (name) =>
      `Tout ce que nous avons publié sur « ${name.toLowerCase()} ». Chaque guide est écrit à partir de pratiques de recrutement réelles, et chaque affirmation sur la mise en page est vérifiable dans les modèles.`,
    intro: [
      'Des guides longs et précis sur ce que les candidats ratent vraiment : à quoi sert une accroche, comment chiffrer un résultat que vous n’aviez pas mesuré sur le moment, ce qu’un logiciel de candidature fait de votre fichier, et ce qui change quand vous postulez hors de France.',
      'Pas de listes à puces recyclées, pas de « mots qui font mouche », aucune promesse de battre un robot. Filtrez par thème ci-dessous, ou commencez par le guide mis en avant.',
    ],
    emptyTitle: 'Aucun article dans ce thème',
    emptyDescription: (requested) =>
      `Rien n’est classé sous « ${requested} ». Le thème a peut-être été renommé depuis le lien que vous avez suivi — les sujets que nous traitons sont listés ci-dessus.`,
    emptyAction: 'Voir tous les articles',
    emptySecondaryHref: '/fr/faq',
    emptySecondaryLabel: 'Consulter la FAQ',
    moreHeading: (name) => (name ? `Toujours sur « ${name.toLowerCase()} »` : 'Autres guides'),
    moreCount: (count) =>
      `${count} ${count === 1 ? 'article' : 'articles'}, du plus récent au plus ancien.`,
    onlyOne: () => 'C’est pour l’instant le seul article classé sous ce thème.',
    browseAll: 'Parcourir tous les guides',
    ctaTitle: 'Lire sur le CV, ce n’est pas en écrire un',
    ctaDescription:
      'Chaque guide ici est écrit en regard du même éditeur que vous pouvez ouvrir dans trente secondes. Choisissez un modèle, collez ce que vous avez, et corrigez au fil de la lecture.',
    ctaPrimaryLabel: 'Créer mon CV — gratuit',
    ctaSecondaryHref: '/fr/modeles-de-cv',
    ctaSecondaryLabel: 'Parcourir les modèles',
    ctaNote: (siteName) =>
      `Sans carte bancaire. ${siteName} garde votre CV dans votre compte pour l’adapter à la candidature suivante.`,
    itemListName: (name, siteName) => (name ? `Blog ${siteName} : ${name}` : `Blog ${siteName}`),
  },
};

const de: BlogChrome = {
  homeLabel: 'Startseite',
  homePath: '/de',
  blogLabel: 'Ratgeber',
  published: 'Veröffentlicht am',
  updated: 'Aktualisiert am',
  readingTimeLabel: 'Lesezeit',
  minRead: (minutes) => `${minutes} Min. Lesezeit`,
  topics: 'Themen',
  onThisPage: 'Auf dieser Seite',
  sectionCount: (count) => `${count} Abschnitte`,
  faqTitle: 'Fragen, die sich daraus ergeben',
  faqDescription: 'Die Rückfragen, die wir zu diesem Thema am häufigsten bekommen.',
  keepReading: 'Weiterlesen',
  previous: '← Vorheriger Artikel',
  next: 'Nächster Artikel →',
  practiceEyebrow: 'In die Praxis umsetzen',
  templatesPath: '/de/lebenslauf-vorlagen',
  browseTemplates: 'Alle Vorlagen ansehen',
  browseTemplatesTail:
    'Sie können das Design jederzeit wechseln, ohne ein geschriebenes Wort zu verlieren.',
  relatedEyebrow: 'Passend dazu',
  relatedTitle: 'Ratgeber, die diesen ergänzen',
  relatedDescription: 'Ausgewählt nach dem, was sie hinzufügen, nicht nach ihrem Datum.',
  ctaTitle: 'Jetzt den Lebenslauf schreiben',
  ctaDescription:
    'Öffnen Sie den Editor mit einer bereits gewählten Vorlage, gehen Sie Ihren Werdegang Abschnitt für Abschnitt durch und laden Sie das PDF herunter, sobald es sich so liest, wie Sie es möchten.',
  ctaPrimaryLabel: 'Lebenslauf erstellen — kostenlos',
  ctaSecondaryHref: '/de/lebenslauf-erstellen',
  ctaSecondaryLabel: 'So funktioniert der Editor',
  ctaNote: (siteName) =>
    `${siteName} ist kostenlos nutzbar — ohne Kreditkarte, und der PDF-Download ist inklusive.`,
  index: {
    metaTitle: 'Lebenslauf-Ratgeber',
    metaDescription:
      'Praktische Ratgeber für einen Lebenslauf, der gelesen wird: Aufbau, Formulierung, Bewerbungssoftware und die Konventionen des deutschen Bewerbungsmarkts.',
    keywords: [
      'lebenslauf tipps',
      'lebenslauf schreiben',
      'bewerbung tipps',
      'tabellarischer lebenslauf',
      'bewerbungsfoto',
    ],
    categoryMetaTitle: (name) => `${name} — Lebenslauf-Ratgeber`,
    categoryMetaDescription: (count, name, siteName) =>
      `${count} ${count === 1 ? 'praktischer Ratgeber' : 'praktische Ratgeber'} zum Thema „${name}“, geschrieben und aktuell gehalten von der ${siteName}-Redaktion.`,
    filterLabel: 'Artikel nach Thema filtern',
    allArticles: 'Alle Artikel',
    eyebrow: (total, siteName) => `${total} Ratgeber · von der ${siteName}-Redaktion`,
    heading: (name) => name ?? 'Lebenslauf-Ratgeber',
    categoryIntro: (name) =>
      `Alles, was wir zum Thema „${name}“ veröffentlicht haben. Jeder Ratgeber stützt sich auf echte Recruiting-Praxis, und jede Aussage zum Layout lässt sich an den Vorlagen überprüfen.`,
    intro: [
      'Ausführliche, konkrete Ratgeber zu den Stellen, an denen Bewerbungen tatsächlich scheitern: wozu ein Kurzprofil dient, wie Sie einen Erfolg beziffern, den Sie damals nicht gemessen haben, was eine Bewerbungssoftware mit Ihrer Datei macht und was sich ändert, wenn Sie sich im Ausland bewerben.',
      'Keine recycelten Listen, keine „Powerwörter“ und keine Versprechen, einen Roboter zu überlisten. Filtern Sie unten nach Thema oder beginnen Sie mit dem hervorgehobenen Ratgeber.',
    ],
    emptyTitle: 'Keine Artikel zu diesem Thema',
    emptyDescription: (requested) =>
      `Unter „${requested}“ ist nichts abgelegt. Das Thema wurde möglicherweise umbenannt, seit der Link erstellt wurde — die Themen, über die wir schreiben, stehen oben.`,
    emptyAction: 'Alle Artikel anzeigen',
    emptySecondaryHref: '/de/faq',
    emptySecondaryLabel: 'Zu den häufigen Fragen',
    moreHeading: (name) => (name ? `Mehr zum Thema „${name}“` : 'Weitere Ratgeber'),
    moreCount: (count) => `${count} Artikel, die neuesten zuerst.`,
    onlyOne: () => 'Bisher ist dies der einzige Artikel zu diesem Thema.',
    browseAll: 'Alle Ratgeber ansehen',
    ctaTitle: 'Über Lebensläufe lesen heißt noch nicht, einen zu schreiben',
    ctaDescription:
      'Jeder Ratgeber hier ist mit Blick auf denselben Editor geschrieben, den Sie in dreißig Sekunden öffnen können. Wählen Sie eine Vorlage, fügen Sie ein, was Sie haben, und verbessern Sie es beim Lesen.',
    ctaPrimaryLabel: 'Lebenslauf erstellen — kostenlos',
    ctaSecondaryHref: '/de/lebenslauf-vorlagen',
    ctaSecondaryLabel: 'Vorlagen ansehen',
    ctaNote: (siteName) =>
      `Keine Kreditkarte. ${siteName} speichert Ihren Lebenslauf in Ihrem Konto, damit Sie ihn für die nächste Bewerbung anpassen können.`,
    itemListName: (name, siteName) =>
      name ? `${siteName}-Ratgeber: ${name}` : `${siteName}-Ratgeber`,
  },
};

const BLOG_COPY: Partial<Record<Locale, BlogChrome>> = { en, fr, de };

/** The chrome for one language, falling back to English where a language has none yet. */
export function blogCopy(locale: Locale): BlogChrome {
  return BLOG_COPY[locale] ?? BLOG_COPY[DEFAULT_LOCALE]!;
}
