import type { BlogPost } from '@/types/blog';

import { redactionFr } from './authors';

const post: BlogPost = {
  slug: 'cv-sans-experience',
  locale: 'fr',
  title: 'CV sans expérience : quoi mettre à la place',
  description:
    'Formation, projets, jobs d’été, engagement associatif : comment remplir un premier CV sans inventer d’expérience, et dans quel ordre présenter ce que vous avez.',
  excerpt:
    'Un premier CV n’est pas un CV vide. Vous avez une formation, des projets, des jobs, des engagements — le travail consiste à les présenter dans l’ordre où un recruteur les cherche.',
  category: 'Rédaction du CV',
  tags: ['Premier CV', 'Étudiants', 'Jeunes diplômés', 'Rédaction'],
  publishedAt: '2026-12-11',
  updatedAt: '2026-12-11',
  readingMinutes: 0, // calculé à partir du corps par lib/blog.ts — laisser à 0.
  author: redactionFr,
  faq: [
    {
      question: 'Que mettre sur un CV quand on n’a jamais travaillé ?',
      answer:
        'Votre formation en premier, détaillée ; vos projets d’études présentés comme des missions ; vos jobs d’été, stages et missions d’intérim, même courts ; vos engagements associatifs ou sportifs avec un rôle précis ; vos langues avec un niveau vérifiable. Personne n’a « rien » : la question est de savoir dans quel ordre le montrer.',
    },
    {
      question: 'Faut-il mettre le baccalauréat sur son CV ?',
      answer:
        'Tant que c’est votre diplôme le plus élevé, oui. Dès que vous avez un diplôme du supérieur, le bac se réduit à une ligne — série et année — puis disparaît quand votre parcours s’étoffe. Les mentions et le lycée n’apportent plus rien après le premier diplôme post-bac.',
    },
    {
      question: 'Comment indiquer son niveau de langue ?',
      answer:
        'Avec une référence que le recruteur peut interpréter : le niveau du cadre européen (A1 à C2) ou un score de test, comme « Anglais : B2 — TOEIC 850 ». « Anglais : courant » ou « bon niveau » ne dit rien, car chacun l’écrit.',
    },
    {
      question: 'Un premier CV doit-il tenir sur une page ?',
      answer:
        'Oui, sans exception. Une deuxième page sur un premier CV signale du remplissage, quel que soit son contenu. Si vous débordez, ce sont les détails du lycée et les compétences génériques qui partent en premier.',
    },
  ],
  body: [
    {
      type: 'paragraph',
      text: 'Le premier CV pose un problème qui paraît insoluble : les offres demandent de l’expérience, et on ne peut pas en acquérir sans emploi. En pratique, le recruteur qui lit un CV de débutant le sait parfaitement. Il ne cherche pas une expérience que vous n’avez pas ; il cherche des indices que vous apprendrez vite et que vous tiendrez vos engagements.',
    },
    {
      type: 'paragraph',
      text: 'Ces indices, vous les avez déjà. Ils sont simplement ailleurs que dans une rubrique « Expérience professionnelle ».',
    },
    {
      type: 'heading',
      level: 2,
      text: 'L’ordre qui fonctionne pour un débutant',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        '**Le titre et l’accroche.** Ce que vous cherchez, en une ligne, avec l’intitulé du poste visé.',
        '**La formation.** En tête, puisque c’est votre atout principal : diplôme, établissement, année, et les enseignements qui ont un rapport avec le poste.',
        '**Les projets.** Projets de groupe, mémoires, projets personnels, présentés comme des missions.',
        '**Les expériences.** Stages, jobs d’été, intérim, missions courtes — même sans lien apparent avec le poste.',
        '**Les engagements.** Associations, sport en club, bénévolat, avec le rôle tenu.',
        '**Compétences et langues.** Des outils nommés et des niveaux vérifiables.',
      ],
    },
    {
      type: 'paragraph',
      text: 'C’est l’inverse de l’ordre d’un CV confirmé, où l’expérience passe devant. Le principe est le même : ce qui pèse le plus arrive en premier, et pour vous, aujourd’hui, c’est la formation.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Transformer un projet d’études en mission',
    },
    {
      type: 'paragraph',
      text: 'Un projet de groupe est traité comme un exercice parmi d’autres — sauf si vous l’écrivez comme ce qu’il était réellement : un livrable, une équipe, un délai, une contrainte. C’est exactement ce qu’on attend d’une mission en entreprise.',
    },
    {
      type: 'table',
      head: ['Formulation habituelle', 'Ce que le recruteur en retient', 'Formulation qui travaille pour vous'],
      rows: [
        [
          'Projet tutoré en marketing',
          'Un intitulé de cours',
          'Étude de marché pour une PME locale, équipe de 5, présentée au dirigeant — deux recommandations retenues',
        ],
        [
          'Mémoire de fin d’études',
          'Un passage obligé du diplôme',
          'Mémoire sur les délais de paiement des TPE : 40 entretiens menés, note 16/20',
        ],
        [
          'Création d’un site web',
          'Un loisir',
          'Site de réservation pour le club de tennis de ma ville, en ligne depuis 2025, utilisé par 120 adhérents',
        ],
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'N’inventez rien',
      text: 'Chiffrer un projet ne veut pas dire gonfler ses résultats. Un recruteur pose des questions en entretien, et un chiffre que vous ne savez pas expliquer vous coûte plus qu’un chiffre absent. Écrivez ce qui s’est passé, avec les ordres de grandeur réels.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Le job d’été compte',
    },
    {
      type: 'paragraph',
      text: 'Un été en caisse, en restauration ou en préparation de commandes paraît sans rapport avec un poste de bureau. Pourtant il prouve ce qu’aucun diplôme ne prouve : que vous arrivez à l’heure, que vous tenez un rythme, que vous gérez des clients mécontents, et qu’un employeur vous a fait confiance — parfois deux étés de suite, ce qui mérite d’être écrit.',
    },
    {
      type: 'paragraph',
      text: 'Ces arguments sont détaillés pour le cas particulier de l’apprentissage dans [CV en alternance](/fr/blog/cv-alternance), mais ils valent pour tout premier poste.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Ce qu’il faut retirer',
    },
    {
      type: 'checklist',
      items: [
        'Le brevet des collèges et les détails du lycée au-delà du bac',
        'Les compétences que tout le monde revendique : « maîtrise d’Internet », « pack Office »',
        'Les qualités en liste : « dynamique, motivé, rigoureux »',
        'Les centres d’intérêt vagues — « lecture, voyages, cinéma »',
        'Une deuxième page',
      ],
    },
    {
      type: 'paragraph',
      text: 'Pour la mise en forme, un modèle en une colonne laisse la place à la formation et aux projets sans les tasser : les [modèles de CV](/fr/modeles-de-cv) en proposent plusieurs, et un [CV gratuit](/fr/cv-gratuit) suffit pour un premier emploi. L’accroche, souvent la partie la plus difficile d’un premier CV, a son propre guide : [l’accroche de CV](/fr/blog/accroche-cv).',
    },
  ],
  related: ['cv-alternance', 'accroche-cv', 'lettre-de-motivation'],
};

export default post;
