import type { BlogPost } from '@/types/blog';

import { redactionFr } from './authors';

const post: BlogPost = {
  slug: 'cv-francais-regles',
  locale: 'fr',
  title: 'CV français : ce que les modèles anglo-saxons ignorent',
  description:
    'État civil, photo, longueur, centres d’intérêt : ce qu’un recruteur français attend d’un CV, et pourquoi un modèle américain vous dessert sans que vous le voyiez.',
  excerpt:
    'La plupart des modèles de CV en ligne sont pensés pour le marché américain. Voici ce que le marché français attend à la place — et les quatre endroits où la différence se voit.',
  category: 'Marché français',
  tags: ['CV français', 'Candidature', 'Mise en page', 'Recrutement'],
  publishedAt: '2026-12-09',
  updatedAt: '2026-12-09',
  readingMinutes: 0, // calculé à partir du corps par lib/blog.ts — laisser à 0.
  author: redactionFr,
  faq: [
    {
      question: 'Faut-il indiquer son âge sur un CV en France ?',
      answer:
        'Rien ne vous y oblige, et l’âge ne figure plus sur la majorité des CV envoyés aujourd’hui. La loi interdit de discriminer selon l’âge, mais elle n’interdit pas au candidat de le mentionner. En pratique : si votre âge est un argument — une reconversion assumée, un profil junior pour un poste junior — gardez-le ; sinon, la place est mieux employée ailleurs.',
    },
    {
      question: 'Un CV français doit-il tenir sur une page ?',
      answer:
        'Une page jusqu’à environ dix ans d’expérience, deux au-delà. La règle de la page unique vient du marché américain et se transmet sans son contexte : en France, un cadre avec quinze ans de parcours qui comprime tout sur une page supprime précisément ce qui le distingue. Ce qui ne se pardonne pas, c’est la troisième page.',
    },
    {
      question: 'Quelle différence entre un CV et un résumé américain ?',
      answer:
        'Le « resume » américain est un document court, orienté résultats, sans photo ni état civil, et conçu pour être re-formaté par un recruteur. Le CV français conserve un bloc d’état civil, accepte la photo, et se lit comme un parcours plutôt que comme une liste d’arguments. Un même fichier ne sert pas correctement les deux marchés.',
    },
    {
      question: 'Les centres d’intérêt servent-ils encore à quelque chose ?',
      answer:
        'Oui, à condition qu’ils soient précis. « Lecture, cinéma, voyages » n’apporte rien car cela décrit tout le monde. « Trail — deux marathons par an » ou « trésorier d’une association de 200 adhérents » donne une prise : un sujet d’entretien, parfois une compétence réelle. Trois lignes maximum.',
    },
  ],
  body: [
    {
      type: 'paragraph',
      text: 'La quasi-totalité des générateurs de CV en ligne ont été pensés pour le marché américain, puis traduits. Le vocabulaire change, la structure non — et c’est la structure qui pose problème. Un recruteur parisien qui ouvre un CV construit sur un modèle de Chicago ne se dit pas « voilà un CV américain » : il se dit que quelque chose manque, sans forcément savoir quoi.',
    },
    {
      type: 'paragraph',
      text: 'Cet article porte sur les quatre endroits où la différence est visible, et sur ce qu’il faut faire à la place. Si vous voulez partir d’une base déjà correcte, les [modèles de CV](/fr/modeles-de-cv) de ce site existent en version française et anglo-saxonne.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'L’état civil : un bloc que le marché américain a supprimé',
    },
    {
      type: 'paragraph',
      text: 'Un CV français s’ouvre sur un bloc d’identification : prénom et nom, intitulé du poste visé, ville, téléphone, adresse e-mail. C’est l’équivalent d’une carte de visite, et son absence se remarque.',
    },
    {
      type: 'paragraph',
      text: 'Les modèles américains ont retiré ce bloc pour une raison précise : aux États-Unis, tout élément permettant d’identifier l’origine, l’âge ou la situation familiale d’un candidat expose l’employeur à un risque juridique. Certains services RH suppriment même ces informations avant transmission. En France, le cadre est différent — la discrimination est interdite, mais le CV anonyme n’est pas la norme.',
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Ce qui n’a plus sa place',
      text: 'L’adresse postale complète, la date de naissance, la situation de famille, le nombre d’enfants, la nationalité et le permis B lorsqu’il n’a aucun rapport avec le poste. Ces mentions étaient standard il y a quinze ans ; elles signalent aujourd’hui un CV qui n’a pas été remis à jour. La ville suffit.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'La photo : une convention française, pas une obligation',
    },
    {
      type: 'paragraph',
      text: 'La photo reste courante en France, alors qu’elle a pratiquement disparu au Royaume-Uni, aux États-Unis, en Irlande et au Canada. Elle n’est jamais obligatoire, et aucun recruteur ne peut légalement vous l’imposer.',
    },
    {
      type: 'paragraph',
      text: 'La question utile n’est donc pas « faut-il une photo » mais « cette photo travaille-t-elle pour moi ». Une photo prise à bonne distance, sur fond neutre, avec la tenue que vous porteriez à l’entretien, est neutre au pire et rassurante au mieux. Une photo recadrée depuis un cliché de vacances travaille contre vous. Le sujet est traité en détail dans [faut-il mettre une photo sur son CV](/fr/blog/photo-sur-cv).',
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Si vous candidatez hors de France',
      text: 'Retirez la photo. Pour une candidature britannique, irlandaise, américaine ou canadienne, elle est au mieux inhabituelle, au pire un motif d’écartement du dossier par un service RH qui veut un process défendable. Gardez deux versions du même CV plutôt qu’un compromis qui ne convient à aucun des deux marchés.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'La longueur : une page est une règle importée',
    },
    {
      type: 'paragraph',
      text: 'La règle de la page unique est américaine. Elle se justifie dans un marché où le recruteur passe quelques secondes sur un document avant de le classer, et où le parcours se résume en arguments. Transposée telle quelle en France, elle produit des CV de cadres illisibles, où quinze ans d’expérience sont compressés en six lignes.',
    },
    {
      type: 'table',
      head: ['Profil', 'Longueur attendue', 'Ce qui se voit si vous dépassez'],
      rows: [
        ['Étudiant, premier emploi', 'Une page', 'Du remplissage : des lycéens, des stages d’observation'],
        ['2 à 10 ans d’expérience', 'Une page, deux si dense', 'Des missions anciennes détaillées comme les récentes'],
        ['Cadre, 10 ans et plus', 'Deux pages', 'Une troisième page que personne ne lit'],
        ['Profil académique, recherche', 'Sans limite stricte', 'Rien : publications et enseignements sont attendus'],
      ],
    },
    {
      type: 'paragraph',
      text: 'La vraie contrainte n’est pas le nombre de pages mais la décroissance : le poste actuel mérite quatre ou cinq lignes, celui d’il y a dix ans une seule. Un CV de deux pages où les deux pages ont la même densité est un CV qui n’a pas été arbitré.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Les intitulés de rubriques comptent plus qu’on ne croit',
    },
    {
      type: 'paragraph',
      text: '« Expérience professionnelle », « Formation », « Compétences », « Langues ». Ces intitulés paraissent interchangeables avec leurs variantes créatives — « Mon parcours », « Ce que je sais faire » — et ils ne le sont pas, pour une raison mécanique.',
    },
    {
      type: 'paragraph',
      text: 'Les logiciels de gestion de candidatures découpent un CV en repérant des intitulés qu’ils connaissent. Un titre inventé n’est pas reconnu comme un début de section : le contenu est alors rattaché à la section précédente, ou perdu. Vos trois dernières expériences peuvent ainsi se retrouver indexées comme une suite de votre formation. Le fonctionnement complet est décrit sur la page [CV et ATS](/fr/cv-ats).',
    },
    {
      type: 'checklist',
      items: [
        'Des intitulés standards, écrits en texte réel et non en image',
        'Une seule colonne si le même fichier sert à toutes vos candidatures',
        'Les dates au même format partout : « mars 2022 – aujourd’hui »',
        'Un intitulé de poste sous le nom, qui dit ce que vous cherchez',
        'Des résultats chiffrés là où vous en avez, à leur place dans les missions',
      ],
    },
    {
      type: 'heading',
      level: 2,
      text: 'Ce qui ne change pas d’un marché à l’autre',
    },
    {
      type: 'paragraph',
      text: 'Les conventions diffèrent ; le fond non. Un CV qui fonctionne en France fonctionne pour les mêmes raisons qu’ailleurs : il indique ce que vous avez fait plutôt que ce dont vous étiez responsable, il donne des ordres de grandeur — budget, effectif, volume — et il se lit sans que le lecteur ait à reconstituer la chronologie.',
    },
    {
      type: 'quote',
      text: 'Un recruteur ne cherche pas le meilleur candidat du marché. Il cherche, dans la pile posée devant lui, celui dont le parcours ressemble le plus au poste à pourvoir.',
    },
    {
      type: 'paragraph',
      text: 'C’est aussi pourquoi un CV unique envoyé partout rend rarement service. Reprendre l’intitulé du poste visé et le vocabulaire de l’annonce dans les deux ou trois premières lignes coûte cinq minutes et change ce que le lecteur voit en premier. Vous pouvez partir d’un [CV gratuit](/fr/cv-gratuit) et en garder plusieurs versions.',
    },
  ],
  related: ['photo-sur-cv', 'cv-alternance'],
};

export default post;
