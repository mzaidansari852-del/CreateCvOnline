import type { BlogPost } from '@/types/blog';

import { redaktionDe } from './authors';

const post: BlogPost = {
  slug: 'luecken-im-lebenslauf',
  locale: 'de',
  title: 'Lücken im Lebenslauf: ehrlich und knapp erklären',
  description:
    'Arbeitssuche, Krankheit, Pflege, Neuorientierung: wie Sie Lücken im Lebenslauf darstellen, ohne sie zu verstecken oder sich seitenlang zu rechtfertigen.',
  excerpt:
    'Deutsche Personaler lesen den Lebenslauf zuerst als Zeitleiste. Eine unerklärte Lücke wirft Fragen auf — eine erklärte kaum. Der Unterschied liegt meist in einer einzigen Zeile.',
  category: 'Bewerbung in Deutschland',
  tags: ['Lücken im Lebenslauf', 'Lebenslauf', 'Bewerbung'],
  publishedAt: '2026-12-11',
  updatedAt: '2026-12-11',
  readingMinutes: 0, // wird von lib/blog.ts aus dem Text berechnet — bei 0 lassen.
  author: redaktionDe,
  faq: [
    {
      question: 'Ab wann ist eine Lücke im Lebenslauf eine Lücke?',
      answer:
        'Als Faustregel fallen wenige Monate zwischen zwei Stellen kaum auf — Bewerbungsphasen dauern. Ab etwa drei Monaten lohnt eine Zeile, die den Zeitraum benennt. Je länger der Zeitraum und je näher an der Gegenwart, desto eher fragt ein Personaler nach.',
    },
    {
      question: 'Muss ich eine Krankheit im Lebenslauf angeben?',
      answer:
        'Eine Diagnose müssen Sie nicht nennen. Es genügt eine neutrale Formulierung wie „Auszeit aus gesundheitlichen Gründen, abgeschlossen“. Das Wort „abgeschlossen“ beantwortet die einzige Frage, die für den Arbeitgeber tatsächlich relevant ist: ob Sie jetzt einsatzfähig sind.',
    },
    {
      question: 'Darf ich Lücken mit Jahresangaben kaschieren?',
      answer:
        'Technisch ja, praktisch nein. In Deutschland sind monatsgenaue Angaben üblich, und reine Jahresangaben lesen erfahrene Personaler genau als das, was sie oft sind: ein Versuch, etwas zu verdecken. Eine offen benannte Lücke wirkt fast immer besser als eine erkennbar versteckte.',
    },
    {
      question: 'Wie schreibe ich Arbeitslosigkeit in den Lebenslauf?',
      answer:
        'Benennen Sie den Zeitraum und das, was Sie darin getan haben: „Berufliche Neuorientierung, Weiterbildung zum Scrum Master (zertifiziert)“. Leere Formeln wie nur „Berufliche Neuorientierung“ kennt jeder Personaler — sie funktionieren erst, wenn etwas Konkretes dahintersteht.',
    },
  ],
  body: [
    {
      type: 'paragraph',
      text: 'Kaum ein Thema verunsichert Bewerbende in Deutschland so sehr wie die Lücke im Lebenslauf. Das hat einen Grund: Deutsche Personaler lesen einen Lebenslauf zuerst als Zeitleiste und prüfen, ob die Stationen lückenlos aneinander anschließen. Was ihnen dabei auffällt, ist allerdings selten die Lücke selbst — sondern ob sie erklärt ist.',
    },
    {
      type: 'paragraph',
      text: 'Eine erklärte Lücke ist eine Information. Eine unerklärte ist eine offene Frage, und offene Fragen beantwortet der Leser im Zweifel selbst, meist ungünstiger als nötig.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Die drei Regeln',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        '**Benennen statt verstecken.** Der Zeitraum steht als eigene Zeile im Lebenslauf, mit Monat und Jahr wie jede andere Station.',
        '**Knapp statt rechtfertigend.** Eine Zeile, höchstens zwei. Die ausführliche Erklärung gehört, wenn überhaupt, ins Gespräch.',
        '**Konkret statt formelhaft.** Was haben Sie in der Zeit getan? Weiterbildung, Projekt, Ehrenamt, Pflege — das Konkrete macht aus einer Lücke eine Station.',
      ],
    },
    {
      type: 'heading',
      level: 2,
      text: 'Formulierungen für die häufigsten Fälle',
    },
    {
      type: 'table',
      head: ['Situation', 'Formulierung im Lebenslauf', 'Was sie leistet'],
      rows: [
        [
          'Arbeitssuche nach Kündigung',
          '04/2025 – 10/2025: Berufliche Neuorientierung, Weiterbildung Projektmanagement (IHK)',
          'Zeigt, dass die Zeit genutzt wurde',
        ],
        [
          'Elternzeit',
          '02/2024 – 01/2025: Elternzeit',
          'Klar und vollständig — mehr braucht es nicht',
        ],
        [
          'Krankheit',
          '06/2023 – 12/2023: Auszeit aus gesundheitlichen Gründen, abgeschlossen',
          'Neutral, ohne Diagnose, mit der relevanten Information',
        ],
        [
          'Pflege von Angehörigen',
          '09/2022 – 08/2023: Pflege eines Familienangehörigen',
          'Benennt eine Verantwortung, die Organisation verlangt',
        ],
        [
          'Längere Reise, Sabbatical',
          '01/2022 – 07/2022: Sabbatical, Reise durch Südostasien',
          'Ehrlich — und häufig ein Gesprächsthema',
        ],
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Elternzeit braucht keine Begründung',
      text: 'Elternzeit ist ein gesetzlicher Anspruch, und Benachteiligung wegen Elternschaft ist unzulässig. Sie müssen sie weder rechtfertigen noch umschreiben. „Elternzeit“ als eigene Zeile ist vollständig.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Was nicht funktioniert',
    },
    {
      type: 'paragraph',
      text: 'Der häufigste Versuch, eine Lücke zu verbergen, ist der Wechsel zu Jahresangaben: „2021 – 2023“ statt „03/2021 – 02/2023“. In einem Markt, in dem monatsgenaue Daten der Standard sind, fällt genau das auf. Ein Lebenslauf, der plötzlich nur noch Jahre nennt, sagt dem Leser, dass es etwas zu verbergen gibt — ohne zu sagen, was.',
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Nichts erfinden',
      text: 'Eine erfundene Tätigkeit, um eine Lücke zu füllen, ist das größte Risiko von allen. Zeugnisse, Referenzen und das Gespräch selbst decken sie leicht auf, und eine nachgewiesene Falschangabe kann noch nach der Einstellung Folgen haben. Eine ehrliche Zeile ist in jedem Fall die bessere Wahl.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Im Anschreiben und im Gespräch',
    },
    {
      type: 'paragraph',
      text: 'Ins Anschreiben gehört eine Lücke nur, wenn sie direkt mit der Bewerbung zu tun hat — etwa wenn eine Weiterbildung in der Lücke der Grund ist, warum Sie sich jetzt auf genau diese Stelle bewerben. Ansonsten steht sie im Lebenslauf, und das genügt.',
    },
    {
      type: 'paragraph',
      text: 'Im Vorstellungsgespräch kann die Frage trotzdem kommen. Bereiten Sie zwei, drei Sätze vor: was der Zeitraum war, was Sie daraus mitgenommen haben, und warum Sie jetzt bereit sind. Ruhig, ohne Entschuldigung, und dann zurück zur Stelle.',
    },
    {
      type: 'checklist',
      items: [
        'Jede Lücke ab etwa drei Monaten als eigene Zeile, mit Monat und Jahr',
        'Eine Zeile Erklärung, keine Rechtfertigung',
        'Etwas Konkretes, wenn es das gibt: Weiterbildung, Projekt, Ehrenamt',
        'Keine Diagnose, keine Details, die niemand gefragt hat',
        'Keine Jahresangaben, um etwas zu verdecken',
      ],
    },
    {
      type: 'paragraph',
      text: 'Wie der Lebenslauf insgesamt nach deutschen Konventionen aufgebaut ist, steht in [Lebenslauf: Aufbau und Inhalt](/de/ratgeber/lebenslauf-aufbau). Den Lebenslauf selbst können Sie direkt [online erstellen](/de/lebenslauf-erstellen) — Zeiträume mit Monat und Jahr sind dort der Standard.',
    },
  ],
  related: ['lebenslauf-aufbau', 'bewerbungsfoto'],
};

export default post;
