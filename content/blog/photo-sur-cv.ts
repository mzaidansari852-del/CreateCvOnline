import type { BlogPost } from '@/types/blog';

import { redactionFr } from './authors';

const post: BlogPost = {
  slug: 'photo-sur-cv',
  locale: 'fr',
  title: 'Faut-il mettre une photo sur son CV ?',
  description:
    'La réponse dépend du pays où vous postulez, pas du goût du recruteur. Ce que disent l’usage et la loi en France, et quand la photo vous dessert vraiment.',
  excerpt:
    'En France elle reste courante, à Londres elle fait écarter le dossier. La photo de CV n’est pas une question de style : c’est une convention locale, et elle se décide marché par marché.',
  category: 'Marché français',
  tags: ['Photo de CV', 'CV français', 'International', 'Candidature'],
  publishedAt: '2026-12-11',
  updatedAt: '2026-12-11',
  readingMinutes: 0, // calculé à partir du corps par lib/blog.ts — laisser à 0.
  author: redactionFr,
  faq: [
    {
      question: 'La photo est-elle obligatoire sur un CV en France ?',
      answer:
        'Non, jamais. Aucun employeur ne peut exiger une photographie pour examiner une candidature, et son absence ne constitue pas un dossier incomplet. L’usage reste répandu en France, mais il s’agit d’une convention, pas d’une règle.',
    },
    {
      question: 'Un recruteur peut-il écarter un CV sans photo ?',
      answer:
        'Il ne le devrait pas, et écarter une candidature sur ce motif l’expose juridiquement. En pratique, l’absence de photo passe inaperçue sur un CV par ailleurs soigné : ce qui se remarque, c’est un emplacement vide laissé par un modèle mal rempli.',
    },
    {
      question: 'Faut-il une photo pour postuler au Royaume-Uni ou aux États-Unis ?',
      answer:
        'Non, et il faut activement l’éviter. Dans ces pays, une photo expose l’employeur à un risque de discrimination : certains services RH la retirent avant transmission, d’autres écartent le dossier pour garder un processus défendable. Envoyez une version sans photo.',
    },
    {
      question: 'Quelle photo utiliser ?',
      answer:
        'Un cadrage à mi-buste, un fond neutre, un éclairage frontal, et la tenue que vous porteriez à l’entretien. Une photo prise au téléphone contre un mur uni par quelqu’un d’autre fait l’affaire. Ce qui ne va pas : un selfie, un recadrage depuis une photo de groupe, des lunettes de soleil, une photo de plus de cinq ans.',
    },
  ],
  body: [
    {
      type: 'paragraph',
      text: 'La question revient à chaque candidature, et la plupart des réponses que l’on trouve sont des opinions. Ce n’en est pas une : la photo de CV est une convention locale, et elle se décide en fonction du pays où le dossier sera lu — pas de ce que vous trouvez plus élégant.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Ce que dit le droit français',
    },
    {
      type: 'paragraph',
      text: 'La photo n’est obligatoire nulle part. Un employeur ne peut pas la réclamer comme condition d’examen d’une candidature, et la discrimination à l’embauche — sur l’origine, l’âge, l’apparence physique, le sexe, l’état de santé — est interdite par le code du travail et le code pénal.',
    },
    {
      type: 'paragraph',
      text: 'Ce que la loi n’interdit pas, c’est que vous choisissiez d’en mettre une. Et c’est là que la question devient pratique plutôt que juridique : une photo transmet des informations que vous ne contrôlez pas entièrement, à un lecteur dont vous ne connaissez pas les biais. Le CV anonyme a été expérimenté en France précisément pour cette raison, sans s’imposer.',
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'La règle courte',
      text: 'Si vous postulez en France, la photo est optionnelle et neutre : elle ne vous fera ni gagner ni perdre un entretien à elle seule. Si vous postulez dans un pays anglophone, retirez-la. Ne cherchez pas un compromis entre les deux : gardez deux fichiers.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Pays par pays',
    },
    {
      type: 'table',
      head: ['Marché', 'Usage', 'À faire'],
      rows: [
        ['France', 'Courante, en recul chez les grands groupes', 'Au choix — neutre dans les deux cas'],
        ['Royaume-Uni, Irlande', 'Absente, et mal vue', 'Retirer'],
        ['États-Unis, Canada', 'Absente ; risque juridique pour l’employeur', 'Retirer'],
        ['Allemagne, Autriche, Suisse', 'Traditionnellement attendue, en recul', 'Plutôt en mettre une'],
        ['Pays-Bas, Scandinavie', 'Optionnelle, sans attente forte', 'Au choix'],
        ['Maghreb, Moyen-Orient', 'Fréquente', 'Plutôt en mettre une'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Si vos candidatures couvrent plusieurs de ces marchés, le plus simple est de traiter la photo comme un paramètre du document plutôt que comme un choix définitif. Les [modèles de CV](/fr/modeles-de-cv) de ce site se déclinent avec et sans emplacement photo, ce qui évite le bloc vide ou l’image écrasée quand on bascule de l’un à l’autre.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Le problème technique dont personne ne parle',
    },
    {
      type: 'paragraph',
      text: 'Une photo est une image, et une image ne contient pas de texte. Cela paraît évident, mais deux conséquences en découlent et expliquent une partie des candidatures qui n’aboutissent jamais.',
    },
    {
      type: 'list',
      items: [
        'Placée dans un **en-tête de document**, la photo entraîne souvent avec elle le bloc de contact : certains extracteurs ignorent purement et simplement les en-têtes, et votre nom comme votre adresse e-mail disparaissent du dossier enregistré.',
        'Dans une **mise en page à deux colonnes** construite autour d’elle, elle impose un ordre de lecture que le logiciel peut parcourir de travers — vos compétences se retrouvent insérées au milieu d’un poste de 2019.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Ce n’est pas un argument contre la photo, c’est un argument contre une certaine façon de la placer. Une photo posée dans le corps du document, à côté d’un bloc de contact écrit en texte réel, ne pose aucun problème. Le fonctionnement des logiciels de candidature est détaillé sur la page [CV et ATS](/fr/cv-ats).',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Si vous en mettez une',
    },
    {
      type: 'checklist',
      items: [
        'Cadrage à mi-buste, visage net, regard vers l’objectif',
        'Fond uni et clair : un mur suffit, inutile d’aller en studio',
        'La tenue que vous porteriez à l’entretien pour ce poste précis',
        'Une photo de moins de cinq ans, qui vous ressemble aujourd’hui',
        'Un fichier léger : une image de 4 Mo gonfle le PDF sans rien améliorer',
      ],
    },
    {
      type: 'quote',
      text: 'Une bonne photo de CV ne se remarque pas. Elle confirme simplement qu’il y a une personne derrière le document — c’est tout ce qu’on lui demande.',
    },
    {
      type: 'paragraph',
      text: 'Et si l’hésitation persiste, elle signale généralement autre chose : un doute sur le reste du dossier. Le contenu décide, pas la photo. Les conventions françaises dans leur ensemble sont reprises dans [CV français : ce que les modèles anglo-saxons ignorent](/fr/blog/cv-francais-regles).',
    },
  ],
  related: ['cv-francais-regles', 'cv-alternance'],
};

export default post;
