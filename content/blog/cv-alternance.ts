import type { BlogPost } from '@/types/blog';

import { redactionFr } from './authors';

const post: BlogPost = {
  slug: 'cv-alternance',
  locale: 'fr',
  title: 'CV en alternance : ce que l’entreprise lit vraiment',
  description:
    'Rythme, dates, école, expériences qui comptent : comment écrire un CV d’alternance quand vous n’avez pas encore de parcours professionnel à montrer.',
  excerpt:
    'En alternance, l’entreprise ne recrute pas quelqu’un qui sait déjà faire. Elle recrute quelqu’un qu’elle va former pendant deux ans. Cela change ce qu’il faut mettre sur le CV.',
  category: 'Marché français',
  tags: ['Alternance', 'Étudiants', 'Premier CV', 'Candidature'],
  publishedAt: '2026-12-10',
  updatedAt: '2026-12-10',
  readingMinutes: 0, // calculé à partir du corps par lib/blog.ts — laisser à 0.
  author: redactionFr,
  faq: [
    {
      question: 'Que mettre sur un CV d’alternance quand on n’a aucune expérience ?',
      answer:
        'Les projets scolaires détaillés comme des missions, les jobs d’été même sans rapport avec le poste, les stages d’observation, le bénévolat et les responsabilités associatives. Un job d’été en caisse montre la ponctualité, la relation client et la tenue d’un poste sur la durée — trois choses qu’un tuteur cherche réellement chez un alternant.',
    },
    {
      question: 'Faut-il indiquer le rythme de l’alternance sur le CV ?',
      answer:
        'Oui, et c’est l’information la plus souvent oubliée. Le rythme — « 3 semaines en entreprise / 1 semaine en centre de formation » — détermine si vous êtes présent au moment où l’équipe a besoin de vous. Un recruteur qui ne le trouve pas doit vous écrire pour le demander, ou passer au dossier suivant.',
    },
    {
      question: 'Quelle est la différence entre un CV d’alternance et un CV classique ?',
      answer:
        'Un CV classique démontre ce que vous savez déjà faire. Un CV d’alternance démontre que vous serez formable et fiable sur deux ans : d’où l’importance de la formation, du rythme, des dates et de ce que vous avez mené à terme, même en dehors du travail.',
    },
    {
      question: 'Doit-on mettre son école en haut du CV ?',
      answer:
        'En alternance, oui. La formation visée explique la candidature et détermine le rythme, le niveau et la durée du contrat. Elle passe donc avant les expériences, ce qui est l’inverse de l’ordre habituel d’un CV professionnel.',
    },
  ],
  body: [
    {
      type: 'paragraph',
      text: 'La plupart des CV d’alternance échouent sur la même erreur : ils imitent un CV de professionnel junior. Le candidat gonfle trois semaines de stage en « gestion de projet », passe sa formation en bas de page, et oublie l’information que l’entreprise cherchait en premier.',
    },
    {
      type: 'paragraph',
      text: 'Or une entreprise qui recrute un alternant ne cherche pas quelqu’un capable de tenir le poste aujourd’hui. Elle sait qu’elle va former cette personne pendant un à trois ans, qu’elle sera absente une semaine sur quatre, et qu’un tuteur devra y consacrer du temps. Les questions qu’elle se pose sont donc différentes — et votre CV doit y répondre dans l’ordre.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Les quatre questions, dans l’ordre où elles se posent',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        '**Quelle formation, et pour quel diplôme ?** Cela fixe le niveau, la durée et ce que l’entreprise peut légalement vous confier.',
        '**Quel rythme, et à partir de quand ?** Trois semaines sur quatre en entreprise et une semaine en centre n’a rien à voir avec deux jours / trois jours pour une équipe qui doit organiser son planning.',
        '**Cette personne tiendra-t-elle deux ans ?** C’est la vraie inquiétude. Un alternant qui abandonne au bout de six mois coûte un recrutement, une formation et un tuteur mobilisé pour rien.',
        '**Qu’a-t-elle déjà mené à terme ?** Peu importe que ce soit un projet scolaire, une association ou un job d’été : la question est de savoir si vous finissez ce que vous commencez.',
      ],
    },
    {
      type: 'callout',
      tone: 'success',
      title: 'Le bloc qui fait la différence',
      text: 'Sous votre nom, trois lignes : le diplôme préparé et l’établissement, le rythme exact, les dates de début et de fin du contrat. Cela répond aux deux premières questions avant même que le recruteur ait commencé à lire, et vous distingue immédiatement des dossiers où il faut aller chercher l’information.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Faire exister une expérience que vous jugez insignifiante',
    },
    {
      type: 'paragraph',
      text: 'Le réflexe est de retirer ce qui n’a « pas de rapport ». C’est une erreur de lecture : le tuteur ne cherche pas une compétence métier que vous n’avez pas encore, il cherche des indices de fiabilité. Un été en caisse, deux ans de bénévolat, une colocation gérée, un club tenu — tout cela se raconte.',
    },
    {
      type: 'table',
      head: ['Ce que vous écrivez', 'Ce que le recruteur en tire', 'Formulation plus utile'],
      rows: [
        [
          'Job d’été, supermarché',
          'Rien : la ligne est vide de contenu',
          'Caisse et mise en rayon, 35 h/semaine pendant deux étés consécutifs chez le même employeur',
        ],
        [
          'Projet de groupe à l’école',
          'Un exercice noté parmi d’autres',
          'Projet de fin d’année à 4, sujet imposé, livré en 10 semaines — j’ai tenu la partie base de données',
        ],
        [
          'Bénévole dans une association',
          'Une ligne de remplissage',
          'Trésorier d’une association de 80 adhérents : budget annuel, comptes présentés en assemblée générale',
        ],
      ],
    },
    {
      type: 'paragraph',
      text: 'Notez ce qui change dans la colonne de droite : une durée, un volume, un rôle précis, un résultat vérifiable. Ce sont exactement les éléments qu’un CV professionnel met en avant — vous les avez déjà, ailleurs que dans un emploi.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Ce que votre école apporte à l’entreprise',
    },
    {
      type: 'paragraph',
      text: 'Un contrat en alternance s’accompagne d’un cadre : aides à l’embauche, coût de formation pris en charge, rémunération fixée par un pourcentage du SMIC selon l’âge et l’année d’étude. Beaucoup de petites structures connaissent mal ce dispositif et le trouvent compliqué.',
    },
    {
      type: 'paragraph',
      text: 'Vous n’avez pas à transformer votre CV en argumentaire administratif, mais nommer clairement le centre de formation et le type de contrat — apprentissage ou professionnalisation — retire une inconnue. Les deux n’ouvrent pas aux mêmes aides ni aux mêmes publics, et le recruteur a besoin de savoir lequel vous préparez.',
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'L’erreur qui coûte le plus cher',
      text: 'Envoyer le même CV à trente entreprises sans toucher à la ligne d’accroche. En alternance, les candidatures sont nombreuses et se ressemblent toutes : le dossier qui reprend l’intitulé exact du poste et le nom de l’entreprise dans ses deux premières lignes passe devant, sans être meilleur sur le fond.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'La mise en page : lisible plutôt que remarquable',
    },
    {
      type: 'paragraph',
      text: 'Une page, une colonne, des intitulés de rubriques standards. Les CV très graphiques circulent beaucoup sur les réseaux et se défendent dans les filières créatives, mais ils posent deux problèmes ailleurs : ils passent mal dans les logiciels de candidature, et ils occupent en décoration une place que vous n’avez pas à perdre quand votre parcours tient en quinze lignes.',
    },
    {
      type: 'checklist',
      items: [
        'Formation en haut, expériences ensuite — l’inverse d’un CV professionnel',
        'Le rythme et les dates du contrat visibles sans chercher',
        'Une adresse e-mail que vous relevez tous les jours',
        'Un numéro de téléphone sur lequel vous décrochez, avec une messagerie configurée',
        'Le permis et la mobilité seulement si le poste les suppose',
      ],
    },
    {
      type: 'paragraph',
      text: 'Pour partir d’une base propre, les [modèles de CV](/fr/modeles-de-cv) en une colonne conviennent à ce type de candidature, et la page [créer un CV](/fr/creer-un-cv) permet d’en produire une version PDF sans mise en forme à reprendre. Si vous débutez complètement, les conventions générales du marché français sont réunies dans [CV français : les règles](/fr/blog/cv-francais-regles).',
    },
  ],
  related: ['cv-sans-experience', 'cv-francais-regles', 'photo-sur-cv'],
};

export default post;
