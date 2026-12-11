import type { BlogPost } from '@/types/blog';

import { redactionFr } from './authors';

const post: BlogPost = {
  slug: 'cv-reconversion',
  locale: 'fr',
  title: 'CV de reconversion : présenter un changement de métier',
  description:
    'Ce qui se transfère d’un métier à l’autre, comment l’écrire sans renier votre parcours, et la structure qui fait lire votre projet avant votre ancien poste.',
  excerpt:
    'Un CV de reconversion a un défaut de naissance : il raconte un métier pendant que vous en visez un autre. La structure doit inverser cet ordre — sans rien cacher.',
  category: 'Rédaction du CV',
  tags: ['Reconversion', 'Changement de métier', 'Compétences', 'Rédaction'],
  publishedAt: '2026-12-11',
  updatedAt: '2026-12-11',
  readingMinutes: 0, // calculé à partir du corps par lib/blog.ts — laisser à 0.
  author: redactionFr,
  faq: [
    {
      question: 'Faut-il faire un CV par compétences pour une reconversion ?',
      answer:
        'Un CV purement par compétences, sans chronologie, inquiète les recruteurs : il donne l’impression de cacher quelque chose, et les logiciels de candidature le découpent mal. La forme qui fonctionne est hybride — un bloc de compétences transférables en tête, puis un parcours chronologique court et complet.',
    },
    {
      question: 'Comment présenter une formation de reconversion sur un CV ?',
      answer:
        'En haut, juste sous l’accroche, et avec ce qui la rend crédible : l’organisme, la durée, le diplôme ou le titre visé, les projets réalisés pendant la formation. Une formation en cours se présente comme telle, avec sa date de fin. C’est souvent la preuve la plus forte que votre projet est sérieux.',
    },
    {
      question: 'Doit-on expliquer pourquoi on change de métier ?',
      answer:
        'Sur le CV, en une demi-ligne au plus, dans l’accroche. L’explication complète a sa place dans la lettre de motivation et en entretien. Sur le CV, le recruteur doit surtout comprendre ce que vous visez maintenant, pas pourquoi vous quittez ce que vous faisiez.',
    },
    {
      question: 'Faut-il supprimer son ancien métier du CV ?',
      answer:
        'Non. Un trou de dix ans dans un CV pose beaucoup plus de questions qu’un ancien métier assumé. L’ancien parcours reste, mais il est réécrit dans le vocabulaire du nouveau : on garde les faits, on choisit ceux qui servent le poste visé.',
    },
  ],
  body: [
    {
      type: 'paragraph',
      text: 'Le CV de reconversion part avec un handicap structurel. Écrit de façon habituelle — poste actuel en haut, détaillé — il présente en premier exactement ce que vous êtes en train de quitter. Le recruteur lit « comptable, huit ans » et cherche, sans le trouver, le rapport avec le poste de développeur web auquel vous candidatez.',
    },
    {
      type: 'paragraph',
      text: 'La solution n’est pas de cacher l’ancien métier. C’est de changer l’ordre dans lequel le CV se lit.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Les deux questions du recruteur',
    },
    {
      type: 'paragraph',
      text: 'Devant une candidature de reconversion, un recruteur se pose deux questions, toujours dans cet ordre. D’abord : ce projet est-il sérieux, ou s’agit-il d’une envie passagère ? Ensuite : qu’est-ce que cette personne sait déjà faire qui servira ici ?',
    },
    {
      type: 'paragraph',
      text: 'Votre CV doit répondre à la première avant que le lecteur arrive à votre ancien poste. La preuve qu’un projet est sérieux est presque toujours concrète : une formation suivie ou en cours, des projets réalisés dans le nouveau domaine, parfois un bilan de compétences ou une période d’immersion en entreprise.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'La structure hybride',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        '**L’accroche** — le métier visé, nommé clairement, et ce que vous y apportez de votre parcours précédent.',
        '**La formation de reconversion** — organisme, durée, titre visé, projets réalisés pendant la formation.',
        '**Les compétences transférables** — trois ou quatre, chacune illustrée par un fait tiré de votre ancien métier.',
        '**Le parcours** — chronologique et complet, mais resserré, et réécrit dans le vocabulaire du nouveau métier.',
        '**La formation initiale, les langues, les outils** — en bas, sans s’y attarder.',
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Pourquoi pas un CV « par compétences » pur',
      text: 'Le CV fonctionnel, qui supprime la chronologie au profit de blocs de compétences, est souvent conseillé pour une reconversion. Il pose deux problèmes. Les recruteurs s’en méfient, parce qu’il sert aussi à masquer des périodes d’inactivité. Et les logiciels de candidature, qui cherchent des dates et des employeurs, le découpent mal. La forme hybride garde la clarté des compétences sans perdre la chronologie.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Réécrire l’ancien métier dans le vocabulaire du nouveau',
    },
    {
      type: 'paragraph',
      text: 'C’est le cœur du travail. Votre ancien poste contient presque toujours des missions qui ressemblent au nouveau — il faut les sortir de leur contexte et les nommer dans les termes que votre futur recruteur utilise.',
    },
    {
      type: 'table',
      head: ['Ancien métier', 'Métier visé', 'Ce qui se transfère, écrit pour le nouveau'],
      rows: [
        [
          'Enseignant',
          'Chargé de formation',
          'Conception de 3 programmes annuels, animation de groupes de 30, évaluation des acquis',
        ],
        [
          'Commercial terrain',
          'Chargé de clientèle B2B',
          'Portefeuille de 80 comptes, taux de renouvellement de 92 %, gestion des réclamations',
        ],
        [
          'Comptable',
          'Développeur web',
          'Automatisation des rapprochements bancaires en VBA, puis en Python : 2 jours de travail mensuel supprimés',
        ],
      ],
    },
    {
      type: 'paragraph',
      text: 'Remarquez ce que la troisième ligne fait : elle ne prétend pas que la comptabilité est du développement. Elle trouve, dans le métier précédent, le moment précis où vous faisiez déjà une partie du nouveau. Ce genre de détail est exactement ce qui rend un projet de reconversion crédible.',
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Ne surjouez pas',
      text: 'Présenter dix ans de vente comme « dix ans d’expérience en relation client digitale » pour un poste de product manager se voit immédiatement. Le recruteur connaît le métier visé mieux que vous. Une compétence transférable honnêtement décrite convainc ; une équivalence forcée fait douter du reste.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'L’accroche porte le projet',
    },
    {
      type: 'paragraph',
      text: 'Dans un CV de reconversion, l’accroche fait plus de travail que partout ailleurs : c’est elle qui annonce le changement avant que le lecteur ne le découvre. « Ancienne comptable en reconversion vers le développement web — titre professionnel obtenu en 2026, trois projets en production, et huit ans de rigueur sur des données financières. » Le projet, la preuve, ce qui se transfère : en une phrase.',
    },
    {
      type: 'checklist',
      items: [
        'Le métier visé nommé dans l’accroche, pas seulement le métier quitté',
        'La formation de reconversion en haut, avec ses projets',
        'Trois ou quatre compétences transférables, chacune prouvée par un fait',
        'Un parcours chronologique complet, sans trou inexpliqué',
        'L’ancien métier réécrit dans le vocabulaire du nouveau — sans équivalence forcée',
      ],
    },
    {
      type: 'paragraph',
      text: 'La lettre de motivation est l’endroit où le « pourquoi » se raconte vraiment : voir [lettre de motivation : ce qu’un recruteur lit vraiment](/fr/blog/lettre-de-motivation). Pour la forme, un modèle sobre en une colonne laisse le parcours se lire dans l’ordre voulu — les [modèles de CV](/fr/modeles-de-cv) en proposent plusieurs.',
    },
  ],
  related: ['accroche-cv', 'lettre-de-motivation', 'cv-francais-regles'],
};

export default post;
