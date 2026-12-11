import type { BlogPost } from '@/types/blog';

import { redactionFr } from './authors';

const post: BlogPost = {
  slug: 'lettre-de-motivation',
  locale: 'fr',
  title: 'Lettre de motivation : ce qu’un recruteur lit vraiment',
  description:
    'Trois paragraphes, une idée par paragraphe, et ce qui ne doit jamais y figurer : une méthode pour écrire une lettre de motivation qui se lit jusqu’au bout.',
  excerpt:
    'La lettre de motivation n’est pas un résumé du CV en prose. C’est la seule pièce du dossier où vous expliquez pourquoi ce poste — et elle se joue sur ses trois premières lignes.',
  category: 'Candidature',
  tags: ['Lettre de motivation', 'Candidature', 'Rédaction'],
  publishedAt: '2026-12-11',
  updatedAt: '2026-12-11',
  readingMinutes: 0, // calculé à partir du corps par lib/blog.ts — laisser à 0.
  author: redactionFr,
  faq: [
    {
      question: 'La lettre de motivation est-elle encore obligatoire ?',
      answer:
        'De moins en moins sur les sites d’emploi, où le champ est souvent facultatif. Elle reste attendue pour une candidature spontanée, un stage, une alternance et la plupart des postes de la fonction publique. Quand le formulaire propose de la joindre, joignez-la : c’est la seule partie du dossier qui vous distingue d’un profil comparable.',
    },
    {
      question: 'Quelle longueur pour une lettre de motivation ?',
      answer:
        'Une page, et en pratique 250 à 350 mots. Au-delà, le recruteur survole ; en deçà de 150 mots, la lettre ressemble à une formalité. Envoyée dans le corps d’un e-mail, elle se raccourcit encore : quatre ou cinq phrases suffisent.',
    },
    {
      question: 'Quelle formule de politesse utiliser ?',
      answer:
        '« Je vous prie d’agréer, Madame, Monsieur, l’expression de mes salutations distinguées » reste la formule de référence pour une lettre papier ou un PDF. Une version plus courte, « Je vous prie de recevoir mes salutations distinguées », est désormais parfaitement admise. Dans un e-mail, « Cordialement » suffit.',
    },
    {
      question: 'Faut-il reprendre les informations du CV ?',
      answer:
        'Non. Le recruteur a le CV sous les yeux. La lettre sert à relier deux ou trois éléments de votre parcours au poste précis — pas à les énumérer une seconde fois. Si une phrase de la lettre pourrait figurer telle quelle dans le CV, elle n’a rien à faire dans la lettre.',
    },
  ],
  body: [
    {
      type: 'paragraph',
      text: 'La plupart des lettres de motivation échouent pour la même raison : elles racontent le CV une deuxième fois, en phrases. Le recruteur, qui a le CV ouvert dans l’onglet voisin, n’apprend rien et passe au dossier suivant au bout de quelques lignes.',
    },
    {
      type: 'paragraph',
      text: 'Une lettre utile répond à une seule question que le CV ne traite pas : pourquoi ce poste, dans cette entreprise, maintenant. Tout le reste en découle.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Le plan « vous, moi, nous » — et sa limite',
    },
    {
      type: 'paragraph',
      text: 'La méthode enseignée partout en France découpe la lettre en trois temps : l’entreprise (vous), ce que j’apporte (moi), ce que nous ferons ensemble (nous). Le plan est solide. Son défaut tient à son premier paragraphe : appliqué mécaniquement, il produit trois lignes de compliments sur l’entreprise, recopiés de sa page « À propos », que le recruteur a déjà lus cent fois.',
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Commencez par la correspondance, pas par les compliments',
      text: 'Votre première phrase doit établir le lien entre le poste et vous. « Votre annonce cherche quelqu’un pour reprendre la relation avec vos distributeurs du Grand Ouest : c’est ce que je fais depuis quatre ans pour un fabricant du même secteur. » En une phrase, le recruteur sait pourquoi lire la suite.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Trois paragraphes, une idée chacun',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        '**La correspondance.** Le poste visé, nommé tel qu’il figure dans l’annonce, et la raison pour laquelle votre parcours y répond. Deux ou trois phrases.',
        '**La preuve.** Une ou deux réalisations, choisies parce qu’elles ressemblent à ce que le poste demandera. Avec un ordre de grandeur : un budget, un délai, un volume, un résultat.',
        '**La suite.** Ce qui vous attire dans cette entreprise précisément — un projet, un marché, une façon de travailler — et votre disponibilité pour un échange.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Le deuxième paragraphe est celui qui convainc, et c’est le plus souvent raté : il aligne des qualités (« rigoureux, autonome, doté d’un bon relationnel ») au lieu de les montrer. Une qualité affirmée ne vaut rien ; une situation où elle s’est vue vaut une ligne d’entretien.',
    },
    {
      type: 'table',
      head: ['Ce qu’on lit souvent', 'Pourquoi cela ne fonctionne pas', 'Ce qui fonctionne'],
      rows: [
        [
          'Je me permets de vous adresser ma candidature…',
          'Une formule vide, la même dans toutes les lettres',
          'Entrer directement dans le sujet : le poste et le lien avec vous',
        ],
        [
          'Dynamique et motivé, je saurai m’adapter…',
          'Des adjectifs que chaque candidat revendique',
          'Une situation précise où cette qualité a produit un résultat',
        ],
        [
          'Votre entreprise, leader de son secteur…',
          'De la flatterie recopiée du site institutionnel',
          'Un élément concret qui vous attire : un projet, un client, une méthode',
        ],
      ],
    },
    {
      type: 'heading',
      level: 2,
      text: 'L’objet, l’en-tête et la formule finale',
    },
    {
      type: 'paragraph',
      text: 'Une lettre française conserve une forme assez codifiée, et un recruteur remarque quand elle manque. En haut à gauche, vos coordonnées ; à droite, celles de l’entreprise ; puis le lieu et la date. L’objet tient en une ligne : « Candidature au poste de chargée de clientèle — réf. 2026-114 ». Reprenez la référence de l’annonce quand il y en a une : elle sert à classer votre dossier.',
    },
    {
      type: 'paragraph',
      text: 'La formule finale reste attendue sur un document envoyé en PDF. Inutile de l’allonger : « Je vous prie de recevoir, Madame, Monsieur, mes salutations distinguées » est correct et suffisant. Si vous connaissez le nom du destinataire, utilisez-le en appel : « Madame Dupont, ».',
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'L’erreur qui élimine en une seconde',
      text: 'Le nom d’une autre entreprise oublié dans le texte. C’est le prix d’une lettre recyclée sans relecture, et c’est rédhibitoire. Avant chaque envoi, cherchez dans le document le nom de l’entreprise précédente.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Une lettre assortie au CV',
    },
    {
      type: 'paragraph',
      text: 'Le dossier se lit comme un ensemble. Un CV soigné accompagné d’une lettre dans une police et une mise en page différentes donne l’impression de deux documents assemblés à la hâte. Sur ce site, l’éditeur produit une [lettre de motivation assortie](/fr/cv-gratuit) : elle reprend les polices, la couleur, les marges et la langue du CV, et sort en première page du même PDF.',
    },
    {
      type: 'checklist',
      items: [
        'L’intitulé exact du poste, repris de l’annonce, dans l’objet et la première phrase',
        'Une réalisation chiffrée qui ressemble à ce que le poste demandera',
        'Aucune phrase qui pourrait figurer telle quelle dans le CV',
        'Le nom de l’entreprise vérifié — et aucune trace de la précédente',
        'Une page au maximum, 250 à 350 mots',
      ],
    },
    {
      type: 'paragraph',
      text: 'La lettre et l’accroche du CV répondent à la même question sous deux formats : le guide sur [l’accroche de CV](/fr/blog/accroche-cv) traite de la version en trois lignes.',
    },
  ],
  related: ['accroche-cv', 'cv-francais-regles', 'cv-sans-experience'],
};

export default post;
