import type { BlogPost } from '@/types/blog';

import { redactionFr } from './authors';

const post: BlogPost = {
  slug: 'accroche-cv',
  locale: 'fr',
  title: 'Accroche de CV : trois lignes qui décident de la suite',
  description:
    'À quoi sert l’accroche d’un CV, ce qu’elle doit contenir en trois lignes, et pourquoi les formules toutes faites la rendent invisible. Exemples réécrits à l’appui.',
  excerpt:
    'L’accroche est la partie du CV lue par tout le monde, y compris par ceux qui ne liront rien d’autre. C’est aussi la plus souvent gâchée, avec des adjectifs que chaque candidat revendique.',
  category: 'Rédaction du CV',
  tags: ['Accroche', 'Rédaction', 'Premier CV', 'Reconversion'],
  publishedAt: '2026-12-11',
  updatedAt: '2026-12-11',
  readingMinutes: 0, // calculé à partir du corps par lib/blog.ts — laisser à 0.
  author: redactionFr,
  faq: [
    {
      question: 'Quelle est la différence entre le titre et l’accroche du CV ?',
      answer:
        'Le titre tient en une ligne sous votre nom et nomme le poste visé : « Chargée de communication digitale ». L’accroche, juste en dessous, développe en deux ou trois lignes ce que vous apportez à ce poste. Le titre dit ce que vous cherchez ; l’accroche dit pourquoi vous.',
    },
    {
      question: 'Quelle longueur pour une accroche de CV ?',
      answer:
        'Deux à trois lignes, soit 40 à 60 mots environ. Au-delà, elle devient un paragraphe que le recruteur saute ; en deçà, elle se réduit à un titre bis. Elle doit pouvoir se lire en quelques secondes.',
    },
    {
      question: 'Faut-il changer l’accroche à chaque candidature ?',
      answer:
        'Oui, au moins l’intitulé du poste et un ou deux mots-clés de l’annonce. C’est la modification qui demande le moins de temps et qui change le plus ce que le recruteur voit en premier — et ce que trouve un logiciel de candidature qui recherche les termes de l’offre.',
    },
    {
      question: 'Peut-on écrire l’accroche à la première personne ?',
      answer:
        'C’est possible, mais la forme nominale, sans « je », est plus courante et plus compacte : « Responsable logistique, 8 ans en entrepôt e-commerce » plutôt que « Je suis responsable logistique depuis 8 ans ». L’important est d’être cohérent dans tout le document.',
    },
  ],
  body: [
    {
      type: 'paragraph',
      text: 'L’accroche est le seul passage du CV que tous les lecteurs lisent. Le recruteur qui écartera votre dossier en dix secondes l’aura lue ; celui qui vous convoquera aussi. C’est donc là que se joue la décision de lire le reste — et c’est pourtant l’endroit où l’on trouve le plus de phrases interchangeables.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Pourquoi la plupart des accroches sont invisibles',
    },
    {
      type: 'paragraph',
      text: '« Dynamique, rigoureux et doté d’un excellent relationnel, je recherche un poste me permettant de mettre à profit mes compétences. » Cette phrase figure, à quelques mots près, sur une proportion considérable des CV envoyés. Elle ne dit ni quel métier vous exercez, ni à quel niveau, ni ce que vous cherchez. Le recruteur l’a lue tant de fois qu’il ne la voit plus.',
    },
    {
      type: 'paragraph',
      text: 'Les adjectifs sont le problème. Une qualité que tout le monde revendique ne distingue personne. Ce qui distingue, ce sont des faits : un métier, une durée, un périmètre, un résultat.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Une structure en trois temps',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        '**Qui vous êtes, professionnellement.** Le métier et le niveau : « Responsable logistique, 8 ans en entrepôt e-commerce ».',
        '**Une preuve.** Un ordre de grandeur qui donne la mesure de votre expérience : « jusqu’à 12 000 commandes par jour, équipe de 25 ».',
        '**Ce que vous cherchez.** Le poste visé, idéalement dans les termes de l’annonce : « pour piloter l’ouverture d’un nouveau site ».',
      ],
    },
    {
      type: 'paragraph',
      text: 'Assemblées : « Responsable logistique, 8 ans en entrepôt e-commerce — jusqu’à 12 000 commandes par jour avec une équipe de 25. Je cherche à piloter l’ouverture d’un nouveau site. » Trente mots, et le recruteur sait exactement à qui il a affaire.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Avant, après',
    },
    {
      type: 'table',
      head: ['Profil', 'Accroche générique', 'Accroche réécrite'],
      rows: [
        [
          'Assistante de direction',
          'Organisée et polyvalente, je souhaite mettre mon expérience au service d’une entreprise dynamique.',
          'Assistante de direction auprès d’un comité de 4 dirigeants depuis 6 ans : agendas, déplacements internationaux, préparation des conseils.',
        ],
        [
          'Jeune diplômé',
          'Jeune diplômé motivé, je recherche une première expérience enrichissante.',
          'Diplômé d’un master en contrôle de gestion (2026), stage de 6 mois en clôture mensuelle dans un groupe industriel. Je recherche un poste de contrôleur de gestion junior.',
        ],
        [
          'Reconversion',
          'En pleine reconversion, je suis passionné par le numérique.',
          'Ancien comptable formé au développement web (titre professionnel, 2026), trois projets en production. Je vise un poste de développeur back-end.',
        ],
      ],
    },
    {
      type: 'paragraph',
      text: 'Le cas du jeune diplômé est traité en détail dans [CV sans expérience](/fr/blog/cv-sans-experience), et celui du changement de métier dans [CV de reconversion](/fr/blog/cv-reconversion) — c’est pour ces deux profils que l’accroche pèse le plus.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Adapter à chaque candidature',
    },
    {
      type: 'paragraph',
      text: 'Une accroche ne s’écrit pas une fois pour toutes. Reprendre l’intitulé exact du poste de l’annonce et un ou deux de ses termes clés prend cinq minutes, et sert deux lecteurs à la fois : le recruteur, qui reconnaît immédiatement son besoin, et le logiciel de candidature, qui recherche ces termes dans votre document. Son fonctionnement est décrit sur la page [CV et ATS](/fr/cv-ats).',
    },
    {
      type: 'callout',
      tone: 'success',
      title: 'Si la page blanche bloque',
      text: 'L’outil [CV avec l’IA](/fr/cv-avec-ia) pose une dizaine de questions sur votre parcours et rédige l’accroche, les puces et les dates à partir de vos réponses — puis retire tout chiffre que vous ne lui avez pas donné. Un point de départ à retravailler, pas un texte à envoyer tel quel.',
    },
    {
      type: 'checklist',
      items: [
        'Le métier et le niveau dans les premiers mots',
        'Au moins un ordre de grandeur réel : durée, volume, budget, équipe',
        'Le poste visé, avec l’intitulé de l’annonce',
        'Aucun adjectif que n’importe quel candidat pourrait écrire',
        'Deux à trois lignes, pas davantage',
      ],
    },
  ],
  related: ['cv-sans-experience', 'cv-reconversion', 'lettre-de-motivation'],
};

export default post;
