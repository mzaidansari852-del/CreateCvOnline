import type { BlogPost } from '@/types/blog';

import { redaktionDe } from './authors';

const post: BlogPost = {
  slug: 'bewerbungsfoto',
  locale: 'de',
  title: 'Bewerbungsfoto: Pflicht, Kür oder Risiko?',
  description:
    'Rechtlich ist das Bewerbungsfoto in Deutschland freiwillig, in der Praxis noch verbreitet. Wann es hilft, wann es schadet und worauf es beim Foto ankommt.',
  excerpt:
    'Kaum ein Land hat am Bewerbungsfoto so lange festgehalten wie Deutschland. Verlangen darf es seit 2006 niemand mehr — erwartet wird es trotzdem oft. Eine Entscheidungshilfe.',
  category: 'Bewerbung in Deutschland',
  tags: ['Bewerbungsfoto', 'Bewerbung in Deutschland', 'International', 'Bewerbung'],
  publishedAt: '2026-12-11',
  updatedAt: '2026-12-11',
  readingMinutes: 0, // wird von lib/blog.ts aus dem Text berechnet — bei 0 lassen.
  author: redaktionDe,
  faq: [
    {
      question: 'Ist ein Bewerbungsfoto in Deutschland Pflicht?',
      answer:
        'Nein. Seit dem Allgemeinen Gleichbehandlungsgesetz von 2006 darf ein Arbeitgeber kein Foto verlangen, und eine Bewerbung ohne Foto ist vollständig. Es ist eine Konvention, keine Vorschrift — allerdings eine, die in Deutschland deutlich zäher ist als in den meisten anderen Ländern.',
    },
    {
      question: 'Darf eine Bewerbung ohne Foto aussortiert werden?',
      answer:
        'Wer eine Bewerbung allein deshalb aussortiert, riskiert einen Verstoß gegen das AGG. In der Praxis fällt das Fehlen eines Fotos bei einer ansonsten sorgfältigen Bewerbung kaum auf. Was auffällt, ist ein leeres Fotofeld, das eine Vorlage stehen gelassen hat.',
    },
    {
      question: 'Wohin gehört das Bewerbungsfoto?',
      answer:
        'Oben rechts auf die erste Seite des Lebenslaufs, neben die persönlichen Daten — oder auf ein Deckblatt, falls Sie eines verwenden. Nicht in die Kopfzeile des Dokuments: Manche Bewerbungssoftware ignoriert Kopfzeilen und verliert dabei auch die Kontaktdaten daneben.',
    },
    {
      question: 'Braucht es einen Fotografen?',
      answer:
        'Nicht zwingend. Ein Fotograf liefert verlässlich gutes Licht und einen ruhigen Hintergrund, und in Deutschland ist das der übliche Weg. Ein sorgfältiges Foto vor einer hellen Wand bei Tageslicht, von jemand anderem aufgenommen, kann ausreichen. Ein Selfie oder ein Ausschnitt aus einem Urlaubsfoto reicht nicht.',
    },
  ],
  body: [
    {
      type: 'paragraph',
      text: 'In Großbritannien, den USA, Kanada oder Irland ist das Bewerbungsfoto praktisch verschwunden. In Deutschland ist es nach wie vor verbreitet. Die Frage, ob es auf den Lebenslauf gehört, beantwortet sich deshalb nicht über Geschmack, sondern über zwei Dinge: was das Gesetz sagt, und wo Sie sich bewerben.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Was das AGG geändert hat',
    },
    {
      type: 'paragraph',
      text: 'Bis 2006 war das Foto in Deutschland faktisch Pflicht. Mit dem Allgemeinen Gleichbehandlungsgesetz hat sich die rechtliche Lage gedreht: Arbeitgeber dürfen Bewerbende nicht wegen Merkmalen wie Herkunft, Geschlecht oder Alter benachteiligen — und ein Foto macht viele dieser Merkmale sichtbar. Deshalb kann ein Arbeitgeber es nicht verlangen.',
    },
    {
      type: 'paragraph',
      text: 'Die Antidiskriminierungsstelle des Bundes hat anonymisierte Bewerbungsverfahren — ohne Foto, Namen und Alter — in einem Modellprojekt erprobt. Durchgesetzt haben sie sich als Standard nicht. Das Ergebnis ist die heutige Lage: freiwillig auf dem Papier, verbreitet in der Praxis.',
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Die kurze Regel',
      text: 'Für eine Bewerbung in Deutschland ist das Foto freiwillig und neutral: Ein gutes Foto hilft ein wenig, kein Foto schadet nicht. Für eine Bewerbung im englischsprachigen Ausland lassen Sie es weg. Führen Sie zwei Fassungen, statt einen Kompromiss zu suchen, der keinem Markt passt.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Wann ein Foto hilft — und wann es schadet',
    },
    {
      type: 'table',
      head: ['Situation', 'Foto?', 'Warum'],
      rows: [
        ['Mittelstand, klassische Branchen', 'Eher ja', 'Hier ist das Foto weiterhin die Erwartung'],
        ['Konzern mit Bewerbungsportal', 'Freiwillig', 'Viele Portale haben kein Fotofeld oder bitten ausdrücklich darum, keines zu senden'],
        ['Kundennahe Positionen', 'Eher ja', 'Der persönliche Eindruck zählt hier mehr'],
        ['Ausschreibung bittet um Bewerbung ohne Foto', 'Nein', 'Wer trotzdem eines schickt, zeigt, dass er nicht gelesen hat'],
        ['Großbritannien, USA, Kanada, Irland', 'Nein', 'Dort ein Risiko für den Arbeitgeber, das zur Aussortierung führen kann'],
        ['Österreich, Schweiz', 'Eher ja', 'Ähnliche Gewohnheit wie in Deutschland'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Wenn Ihre Bewerbungen mehrere dieser Märkte abdecken, behandeln Sie das Foto als Einstellung des Dokuments, nicht als endgültige Entscheidung. Die [Lebenslauf-Vorlagen](/de/lebenslauf-vorlagen) dieser Seite gibt es mit und ohne Fotofeld, sodass beim Wechsel weder ein leerer Platzhalter noch ein verzerrtes Bild bleibt.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Das technische Problem, über das kaum jemand spricht',
    },
    {
      type: 'paragraph',
      text: 'Ein Foto ist ein Bild, und ein Bild enthält keinen Text. Das klingt selbstverständlich, erklärt aber einen Teil der Bewerbungen, die im System nie richtig ankommen.',
    },
    {
      type: 'list',
      items: [
        'Steht das Foto in der **Kopfzeile** des Dokuments, nimmt es oft den Kontaktblock mit: Manche Programme lesen Kopfzeilen gar nicht aus, und Name wie E-Mail-Adresse fehlen dann im gespeicherten Datensatz.',
        'Ist das Layout als **zwei Spalten** um das Foto herum gebaut, kann die Software die Spalten in falscher Reihenfolge lesen — und Ihre Kenntnisse landen mitten in einer Station von 2019.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Das spricht nicht gegen das Foto, sondern gegen eine bestimmte Art, es zu platzieren. Ein Foto im Textkörper neben einem Kontaktblock aus echtem Text bereitet keine Probleme. Mehr dazu auf der Seite [ATS-Lebenslauf](/de/ats-lebenslauf).',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Worauf es beim Foto ankommt',
    },
    {
      type: 'checklist',
      items: [
        'Brustbild, Gesicht scharf, Blick in die Kamera',
        'Ruhiger, heller Hintergrund — ein einfarbiger ist am sichersten',
        'Kleidung, die Sie auch zum Vorstellungsgespräch für genau diese Stelle tragen würden',
        'Aktuell: nicht älter als zwei bis drei Jahre, und es sieht Ihnen heute ähnlich',
        'Eine vernünftige Dateigröße — ein Bild mit mehreren Megabyte bläht das PDF auf, ohne es besser zu machen',
      ],
    },
    {
      type: 'quote',
      text: 'Ein gutes Bewerbungsfoto fällt nicht auf. Es bestätigt nur, dass hinter dem Dokument ein Mensch steht — mehr soll es nicht leisten.',
    },
    {
      type: 'paragraph',
      text: 'Wenn die Unsicherheit bleibt, betrifft sie meist etwas anderes: den Rest der Bewerbung. Den Ausschlag gibt der Inhalt, nicht das Foto. Die deutschen Konventionen insgesamt fasst [Lebenslauf: Aufbau und Inhalt nach deutschen Standards](/de/ratgeber/lebenslauf-aufbau) zusammen.',
    },
  ],
  related: ['lebenslauf-aufbau', 'luecken-im-lebenslauf'],
};

export default post;
