import type { BlogPost } from '@/types/blog';

import { redaktionDe } from './authors';

const post: BlogPost = {
  slug: 'ausbildung-bewerbung',
  locale: 'de',
  title: 'Bewerbung für eine Ausbildung: was Betriebe prüfen',
  description:
    'Anschreiben, Lebenslauf, Zeugnisse, Zeitpunkt: wie Sie sich um einen Ausbildungsplatz bewerben, wenn Sie noch keine Berufserfahrung vorweisen können.',
  excerpt:
    'Ein Ausbildungsbetrieb sucht niemanden, der den Beruf schon beherrscht. Er sucht jemanden, den er drei Jahre lang ausbilden kann. Das verändert, worauf es in der Bewerbung ankommt.',
  category: 'Bewerbung in Deutschland',
  tags: ['Ausbildung', 'Berufseinstieg', 'Bewerbung in Deutschland', 'Bewerbung'],
  publishedAt: '2026-12-11',
  updatedAt: '2026-12-11',
  readingMinutes: 0, // wird von lib/blog.ts aus dem Text berechnet — bei 0 lassen.
  author: redaktionDe,
  faq: [
    {
      question: 'Wann sollte man sich für eine Ausbildung bewerben?',
      answer:
        'Früh. Ausbildungen beginnen meist am 1. August oder 1. September, und gerade größere Unternehmen schreiben ihre Plätze oft schon im Herbst des Vorjahres aus. Wer erst im Frühjahr anfängt, findet bei vielen Betrieben die Plätze bereits vergeben. Kleinere Betriebe stellen dagegen häufig auch kurzfristig noch ein.',
    },
    {
      question: 'Welche Unterlagen gehören in eine Bewerbung für eine Ausbildung?',
      answer:
        'Anschreiben, Lebenslauf und die letzten Schulzeugnisse — meist die beiden letzten. Dazu kommen, falls vorhanden, Praktikumsbescheinigungen und Nachweise über Kurse oder Ehrenämter. Alles zusammen in einer einzigen PDF-Datei, sofern das Portal nichts anderes verlangt.',
    },
    {
      question: 'Was tun, wenn die Noten nicht gut sind?',
      answer:
        'Nicht verstecken — das Zeugnis liegt ohnehin bei. Zeigen Sie stattdessen, was die Noten nicht zeigen: ein Praktikum, in dem Sie gut ankamen, ein Fach, das zum Beruf passt und in dem Sie besser sind, eine Verbesserung im letzten Halbjahr. Viele Betriebe achten außerdem auf die Fehltage im Zeugnis, und wenige Fehltage können schwächere Noten teilweise ausgleichen.',
    },
    {
      question: 'Gibt es bei der Ausbildungsbewerbung einen Einstellungstest?',
      answer:
        'Bei größeren Unternehmen häufig: einen Online-Test zu Allgemeinwissen, Mathematik, Sprache und Logik, manchmal ein Assessment-Center. Kleinere Betriebe laden eher direkt zum Gespräch ein, oft verbunden mit einem Probetag. Beides ist eine Chance, mehr zu zeigen, als die Unterlagen zeigen können.',
    },
  ],
  body: [
    {
      type: 'paragraph',
      text: 'Die meisten Bewerbungen um einen Ausbildungsplatz machen denselben Fehler: Sie versuchen, wie eine Bewerbung von Berufserfahrenen auszusehen. Zwei Wochen Schülerpraktikum werden zu „Erfahrung im Kundenservice“, und das Wichtigste — warum gerade dieser Beruf — kommt im dritten Absatz oder gar nicht vor.',
    },
    {
      type: 'paragraph',
      text: 'Dabei weiß jeder Ausbildungsbetrieb, dass Sie den Beruf noch nicht beherrschen. Das ist der Sinn der Ausbildung. Die Fragen, die er sich stellt, sind andere — und Ihre Bewerbung sollte sie in dieser Reihenfolge beantworten.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Die vier Fragen des Ausbildungsbetriebs',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        '**Warum dieser Beruf?** Ein konkreter Grund schlägt jede allgemeine Begeisterung. Ein Praktikum, ein Hobby, ein Familienbetrieb, ein Fach, das Ihnen liegt.',
        '**Wird die Person die Ausbildung durchhalten?** Das ist die eigentliche Sorge. Ein Abbruch nach einem halben Jahr kostet den Betrieb Zeit, Geld und einen Ausbildungsplatz.',
        '**Ist die Person zuverlässig?** Pünktlich, verbindlich, belastbar. Fehltage im Zeugnis, ein Nebenjob über Monate, ein Ehrenamt über Jahre sagen dazu mehr als jede Selbstbeschreibung.',
        '**Was bringt sie schon mit?** Schulfächer, die zum Beruf passen, ein Praktikum, praktische Erfahrung aus Hobbys — nicht als Fachwissen, sondern als Hinweis auf Interesse und Lernfähigkeit.',
      ],
    },
    {
      type: 'callout',
      tone: 'success',
      title: 'Der Satz, der den Unterschied macht',
      text: 'Ein konkreter Grund für den Beruf, gleich zu Beginn des Anschreibens. „Im Schülerpraktikum in einer Kfz-Werkstatt durfte ich bei der Inspektion mithelfen — seitdem weiß ich, dass ich Kfz-Mechatroniker werden will.“ Ein Satz, und der Betrieb weiß, dass hier jemand eine Entscheidung getroffen hat.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Der Lebenslauf ohne Berufserfahrung',
    },
    {
      type: 'paragraph',
      text: 'Ein Lebenslauf für eine Ausbildung ist kurz, und das ist richtig so. Eine Seite reicht. Die Reihenfolge ist umgekehrt zu der eines Berufserfahrenen: Die Schulbildung steht oben, weil sie im Moment Ihr wichtigster Abschnitt ist.',
    },
    {
      type: 'table',
      head: ['Abschnitt', 'Was hineingehört', 'Was es dem Betrieb zeigt'],
      rows: [
        ['Schulbildung', 'Schule, angestrebter oder erreichter Abschluss, Zeitraum, passende Lieblingsfächer', 'Den Stand, auf dem die Ausbildung aufbaut'],
        ['Praktika', 'Betrieb, Zeitraum, zwei, drei konkrete Tätigkeiten', 'Dass Sie den Arbeitsalltag schon kennen'],
        ['Nebenjobs', 'Auch ohne Bezug zum Beruf: Zeitungen austragen, Gastronomie, Supermarkt', 'Zuverlässigkeit über einen längeren Zeitraum'],
        ['Engagement', 'Verein, Ehrenamt, Schülervertretung — mit Ihrer Rolle', 'Verbindlichkeit und Verantwortung'],
        ['Kenntnisse', 'Sprachen mit Niveau, Programme, Führerschein falls relevant', 'Was Sie konkret einbringen'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Ein Nebenjob, der scheinbar nichts mit dem Beruf zu tun hat, gehört trotzdem hinein. Wer zwei Jahre lang jeden Samstag pünktlich im Supermarkt stand, beweist genau das, was ein Ausbildungsbetrieb am meisten sucht. Für die Gestaltung eignen sich die schlichten, einspaltigen [Lebenslauf-Vorlagen](/de/lebenslauf-vorlagen); einen Lebenslauf können Sie auch [kostenlos erstellen](/de/lebenslauf-kostenlos).',
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Nichts aufbauschen',
      text: 'Ein zweiwöchiges Praktikum ist ein zweiwöchiges Praktikum. Wer es zu „Erfahrung in der Kundenbetreuung“ macht, wird im Gespräch danach gefragt — und dann zählt jede Übertreibung doppelt. Beschreiben Sie, was Sie tatsächlich gemacht haben. Das genügt, und es ist glaubwürdig.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Das Anschreiben: kurz und konkret',
    },
    {
      type: 'paragraph',
      text: 'Für die Ausbildungsbewerbung wird das Anschreiben in Deutschland weiterhin fast immer erwartet. Eine Seite, drei kurze Teile: warum dieser Beruf, warum dieser Betrieb, was Sie mitbringen. Den allgemeinen Aufbau, die Betreffzeile und die Form erklärt der Ratgeber [Anschreiben: Aufbau, Länge und was nicht hineingehört](/de/ratgeber/anschreiben).',
    },
    {
      type: 'paragraph',
      text: 'Warum dieser Betrieb, ist die Frage, an der die meisten scheitern — weil sie mit einem Satz über „das renommierte Unternehmen“ beantwortet wird, der auf jeden Betrieb passt. Besser: etwas, das Sie über genau diesen Betrieb wissen. Ein Produkt, ein Standort, die Ausbildungsquote, ein Gespräch auf einer Ausbildungsmesse.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Zeitpunkt und Zeugnisse',
    },
    {
      type: 'paragraph',
      text: 'Die meisten Ausbildungen beginnen am 1. August oder 1. September. Viele größere Unternehmen besetzen ihre Plätze aber schon im Herbst und Winter davor. Beginnen Sie deshalb etwa ein Jahr vor dem gewünschten Start mit der Suche. Bewerben Sie sich, wenn Ihr Abschluss noch aussteht, mit den beiden letzten Zeugnissen — das ist üblich und wird erwartet.',
    },
    {
      type: 'checklist',
      items: [
        'Ein konkreter Grund für den Beruf, gleich im ersten Absatz',
        'Etwas Bestimmtes über genau diesen Betrieb, kein Satz, der auf alle passt',
        'Ein einseitiger Lebenslauf mit der Schulbildung oben',
        'Praktika und Nebenjobs mit echten Tätigkeiten, ohne Übertreibung',
        'Anschreiben, Lebenslauf und die letzten zwei Zeugnisse in einem PDF',
        'Rund ein Jahr vor dem Ausbildungsbeginn anfangen',
      ],
    },
    {
      type: 'paragraph',
      text: 'Wie der Lebenslauf allgemein nach deutschen Konventionen aufgebaut ist, steht in [Lebenslauf: Aufbau und Inhalt](/de/ratgeber/lebenslauf-aufbau). Für die zwei, drei Zeilen ganz oben im Lebenslauf gibt es einen eigenen Ratgeber: [Kurzprofil im Lebenslauf](/de/ratgeber/kurzprofil-lebenslauf).',
    },
  ],
  related: ['anschreiben', 'lebenslauf-aufbau', 'kurzprofil-lebenslauf'],
};

export default post;
