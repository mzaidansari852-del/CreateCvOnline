import type { BlogPost } from '@/types/blog';

import { redaktionDe } from './authors';

const post: BlogPost = {
  slug: 'lebenslauf-aufbau',
  locale: 'de',
  title: 'Lebenslauf: Aufbau und Inhalt nach deutschen Standards',
  description:
    'Was in einen deutschen Lebenslauf gehört, was seit dem AGG fehlen darf und welche Konventionen Vorlagen aus dem englischsprachigen Raum übergehen.',
  excerpt:
    'Der deutsche Lebenslauf folgt anderen Regeln als der amerikanische Resume: monatsgenaue Daten, ein lückenloser Werdegang, Zeugnisse als Anlage. Hier ist, was gilt — und was sich geändert hat.',
  category: 'Bewerbung in Deutschland',
  tags: ['Lebenslauf', 'Bewerbung in Deutschland', 'Aufbau', 'Layout'],
  publishedAt: '2026-12-11',
  updatedAt: '2026-12-11',
  readingMinutes: 0, // wird von lib/blog.ts aus dem Text berechnet — bei 0 lassen.
  author: redaktionDe,
  faq: [
    {
      question: 'Wie lang darf ein Lebenslauf in Deutschland sein?',
      answer:
        'Ein bis zwei Seiten. Berufseinsteiger kommen mit einer Seite aus, Berufserfahrene mit zwei. Eine dritte Seite ist nur in Ausnahmefällen gerechtfertigt, etwa bei Publikationslisten in der Wissenschaft. Wichtiger als die Seitenzahl ist, dass die aktuellen Stationen ausführlicher beschrieben sind als die lange zurückliegenden.',
    },
    {
      question: 'Muss das Geburtsdatum im Lebenslauf stehen?',
      answer:
        'Nein. Seit dem Allgemeinen Gleichbehandlungsgesetz (AGG) von 2006 dürfen Arbeitgeber Bewerbende nicht wegen ihres Alters benachteiligen und können die Angabe nicht verlangen. Viele Lebensläufe enthalten sie aus Gewohnheit weiterhin. Ob Sie sie angeben, entscheiden Sie selbst.',
    },
    {
      question: 'Gehören Ort, Datum und Unterschrift unter den Lebenslauf?',
      answer:
        'Traditionell ja, und bei einer Bewerbung auf Papier wird es weiterhin erwartet. Bei Online-Bewerbungen über ein Portal verzichten viele Bewerbende inzwischen darauf, ohne dass es negativ auffällt. Wenn Sie unterschreiben, dann mit einer eingescannten Unterschrift und einem aktuellen Datum.',
    },
    {
      question: 'Antichronologisch oder chronologisch?',
      answer:
        'Antichronologisch: die aktuelle Station zuerst. Diese Form, oft „amerikanischer Lebenslauf“ genannt, ist in Deutschland inzwischen der Standard. Die rein chronologische Reihenfolge, die mit der Schulzeit beginnt, wirkt heute veraltet.',
    },
  ],
  body: [
    {
      type: 'paragraph',
      text: 'Die meisten Lebenslauf-Vorlagen im Netz stammen aus dem amerikanischen Markt und wurden anschließend übersetzt. Die Sprache stimmt dann, die Konventionen nicht. Ein Personaler in Hamburg, der einen Lebenslauf nach amerikanischem Muster liest, vermisst Dinge, die er gewohnt ist — und wundert sich über Dinge, die er nicht erwartet.',
    },
    {
      type: 'paragraph',
      text: 'Dieser Ratgeber fasst zusammen, was ein deutscher Lebenslauf enthält, in welcher Reihenfolge, und welche Angaben seit dem AGG nicht mehr nötig sind. Wenn Sie direkt mit einer passenden Grundlage beginnen möchten: Die [Lebenslauf-Vorlagen](/de/lebenslauf-vorlagen) dieser Seite folgen deutschen Konventionen.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Der tabellarische Lebenslauf',
    },
    {
      type: 'paragraph',
      text: 'In Deutschland ist der Lebenslauf tabellarisch: links die Zeiträume, rechts die Station. Das hat einen praktischen Grund. Personaler lesen einen deutschen Lebenslauf zuerst als Zeitleiste, um zu prüfen, ob der Werdegang schlüssig und lückenlos ist — erst danach lesen sie die Inhalte.',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        '**Persönliche Daten.** Name, Anschrift, Telefon, E-Mail. Geburtsdatum und Familienstand sind freiwillig.',
        '**Kurzprofil.** Optional, aber zunehmend üblich: zwei bis drei Zeilen zu Beruf, Erfahrung und Ziel.',
        '**Berufserfahrung.** Antichronologisch, mit Monat und Jahr: „03/2022 – heute“.',
        '**Ausbildung.** Studium, Berufsausbildung, Schulabschluss — ebenfalls antichronologisch.',
        '**Kenntnisse.** Sprachen mit Niveau, IT-Kenntnisse mit konkreten Programmen.',
        '**Weiteres.** Ehrenamt, Weiterbildungen, gegebenenfalls Interessen.',
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Monatsgenaue Daten',
      text: 'Hier unterscheidet sich der deutsche Lebenslauf am deutlichsten vom amerikanischen. Jahresangaben wie „2019 – 2021“ fallen auf, weil sie Lücken von bis zu fast zwei Jahren verdecken können — und genau so lesen Personaler sie. Schreiben Sie Monat und Jahr: „09/2019 – 06/2021“.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Was seit dem AGG fehlen darf',
    },
    {
      type: 'paragraph',
      text: 'Das Allgemeine Gleichbehandlungsgesetz von 2006 verbietet Benachteiligungen unter anderem wegen Alter, Geschlecht, Herkunft und Religion. Für den Lebenslauf heißt das: Arbeitgeber können Angaben, die eine solche Benachteiligung ermöglichen, nicht verlangen. Sie dürfen sie trotzdem machen.',
    },
    {
      type: 'table',
      head: ['Angabe', 'Üblich?', 'Empfehlung'],
      rows: [
        ['Geburtsdatum', 'Noch häufig, aus Gewohnheit', 'Freiwillig — weglassen ist kein Nachteil'],
        ['Geburtsort', 'Rückläufig', 'Weglassen'],
        ['Familienstand, Kinder', 'Selten geworden', 'Weglassen'],
        ['Staatsangehörigkeit', 'Gelegentlich', 'Angeben, wenn die Arbeitserlaubnis eine Frage sein könnte'],
        ['Bewerbungsfoto', 'Weiterhin verbreitet', 'Freiwillig — siehe eigener Ratgeber'],
        ['Religion', 'Nein', 'Weglassen, außer bei kirchlichen Arbeitgebern'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Das Foto ist der Sonderfall, weil es in Deutschland länger üblich geblieben ist als in fast allen anderen westlichen Ländern. Die Frage hat einen eigenen Ratgeber: [Bewerbungsfoto: Pflicht, Kür oder Risiko?](/de/ratgeber/bewerbungsfoto)',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Zeugnisse und Anlagen',
    },
    {
      type: 'paragraph',
      text: 'Eine deutsche Besonderheit, die ausländische Vorlagen nicht kennen: Der Lebenslauf steht selten allein. Zur vollständigen Bewerbung gehören in der Regel Arbeitszeugnisse früherer Arbeitgeber und Kopien relevanter Abschlusszeugnisse. Auf ein qualifiziertes Arbeitszeugnis haben Arbeitnehmer in Deutschland auf Verlangen einen gesetzlichen Anspruch — Personaler erwarten deshalb, es zu sehen.',
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Ein PDF, nicht zwölf Dateien',
      text: 'Fassen Sie Anschreiben, Lebenslauf und Anlagen zu einer einzigen PDF-Datei zusammen, sofern das Portal nichts anderes verlangt, und halten Sie die Dateigröße überschaubar. Wer zwölf einzelne Scans hochlädt, macht dem Leser Arbeit, bevor er eine Zeile gelesen hat.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Deckblatt: möglich, nicht nötig',
    },
    {
      type: 'paragraph',
      text: 'Das Deckblatt mit Foto, Name und angestrebter Position ist in Deutschland verbreitet und wird von manchen Ratgebern empfohlen. Es schadet nicht, fügt aber keine Information hinzu, die nicht ohnehin auf dem Lebenslauf steht. Bei Online-Bewerbungen über ein Portal wird es häufig gar nicht mitgelesen.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Überschriften, die Software erkennt',
    },
    {
      type: 'paragraph',
      text: 'Viele Unternehmen lassen Bewerbungen zuerst durch ein Bewerbermanagementsystem laufen, das den Lebenslauf in Felder zerlegt. Es erkennt Abschnitte an üblichen Überschriften: „Berufserfahrung“, „Ausbildung“, „Kenntnisse“. Kreative Varianten wie „Mein Weg“ erkennt es oft nicht, und die Inhalte landen im falschen Feld. Wie das genau funktioniert, steht auf der Seite [ATS-Lebenslauf](/de/ats-lebenslauf).',
    },
    {
      type: 'checklist',
      items: [
        'Tabellarisch und antichronologisch, die aktuelle Station oben',
        'Monat und Jahr bei jeder Station, nicht nur das Jahr',
        'Standardüberschriften, als echter Text und nicht als Grafik',
        'Sprachkenntnisse mit Niveau nach dem Europäischen Referenzrahmen: „Englisch — C1“',
        'Ein bis zwei Seiten, die aktuellen Stationen ausführlicher als die alten',
      ],
    },
    {
      type: 'paragraph',
      text: 'Wenn Ihr Werdegang nicht lückenlos ist, lesen Sie [Lücken im Lebenslauf](/de/ratgeber/luecken-im-lebenslauf) — für den deutschen Markt die Frage, die am meisten Unsicherheit erzeugt. Den Lebenslauf selbst können Sie direkt [online erstellen](/de/lebenslauf-erstellen).',
    },
  ],
  related: ['bewerbungsfoto', 'luecken-im-lebenslauf'],
};

export default post;
