import type { BlogPost } from '@/types/blog';

import { redaktionDe } from './authors';

const post: BlogPost = {
  slug: 'anschreiben',
  locale: 'de',
  title: 'Anschreiben: Aufbau, Länge und was nicht hineingehört',
  description:
    'Betreff, Einstieg, Hauptteil, Schluss: wie ein Anschreiben nach deutschen Gepflogenheiten aussieht, warum „hiermit bewerbe ich mich“ verschenkt ist und wann es entfallen darf.',
  excerpt:
    'Das Anschreiben ist der Teil der Bewerbung, der erklärt, was der Lebenslauf nicht erklären kann: warum diese Stelle. Und es wird an seinen ersten zwei Sätzen gemessen.',
  category: 'Bewerbungsunterlagen',
  tags: ['Anschreiben', 'Bewerbung', 'Bewerbung in Deutschland'],
  publishedAt: '2026-12-11',
  updatedAt: '2026-12-11',
  readingMinutes: 0, // wird von lib/blog.ts aus dem Text berechnet — bei 0 lassen.
  author: redaktionDe,
  faq: [
    {
      question: 'Ist das Anschreiben noch Pflicht?',
      answer:
        'In Deutschland gehört es weiterhin zur vollständigen Bewerbung, sofern die Ausschreibung nichts anderes sagt. Immer mehr Stellenanzeigen und Bewerbungsportale verzichten allerdings ausdrücklich darauf oder machen das Feld optional. Steht in der Anzeige nichts, schicken Sie eines mit; steht dort, dass keines nötig ist, sparen Sie sich die Mühe.',
    },
    {
      question: 'Wie lang darf ein Anschreiben sein?',
      answer:
        'Eine Seite, nicht mehr. Inhaltlich reichen meist drei bis vier kurze Absätze. Eine zweite Seite liest kaum jemand, und sie wirkt, als hätten Sie nicht auswählen können, was wichtig ist.',
    },
    {
      question: 'Gehört eine Gehaltsvorstellung ins Anschreiben?',
      answer:
        'Nur wenn die Stellenanzeige ausdrücklich danach fragt — dann aber auch wirklich, sonst fehlt eine geforderte Angabe. Üblich ist das Jahresbruttogehalt als konkrete Zahl oder enge Spanne, im Schlussabsatz zusammen mit dem frühestmöglichen Eintrittstermin.',
    },
    {
      question: 'Wie beginnt man ein Anschreiben, wenn man den Namen nicht kennt?',
      answer:
        'Mit „Sehr geehrte Damen und Herren,“. Besser ist ein Name: Oft steht in der Anzeige eine Ansprechperson, und wenn nicht, lässt sie sich mit einem kurzen Anruf oder einem Blick auf die Karriereseite herausfinden. Eine namentliche Anrede zeigt, dass Sie sich die Mühe gemacht haben.',
    },
  ],
  body: [
    {
      type: 'paragraph',
      text: 'Das häufigste Problem mit Anschreiben ist nicht die Form, sondern der Inhalt: Es erzählt den Lebenslauf noch einmal, in ganzen Sätzen. Die Personalerin, die den Lebenslauf im nächsten Fenster offen hat, erfährt nichts Neues und legt die Bewerbung nach einem Absatz beiseite.',
    },
    {
      type: 'paragraph',
      text: 'Ein gutes Anschreiben beantwortet eine einzige Frage, die der Lebenslauf nicht beantworten kann: warum genau diese Stelle, bei genau diesem Unternehmen, jetzt. Alles andere ergibt sich daraus.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Die Form: knapp und nach DIN 5008',
    },
    {
      type: 'paragraph',
      text: 'Ein deutsches Anschreiben folgt in der Form den Regeln für Geschäftsbriefe, wie sie die DIN 5008 beschreibt. Personaler bemerken, wenn etwas fehlt — nicht weil sie Normen prüfen, sondern weil sie die Form gewohnt sind.',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        '**Absender** oben, mit Name, Anschrift, Telefon und E-Mail.',
        '**Empfänger** mit Unternehmen, Ansprechperson und Anschrift.',
        '**Ort und Datum**, rechtsbündig.',
        '**Betreffzeile**, fett und ohne das Wort „Betreff“: „Bewerbung als Projektmanagerin — Kennziffer 2026-114“.',
        '**Anrede**, möglichst mit Namen: „Sehr geehrte Frau Becker,“. Nach dem Komma geht es kleingeschrieben weiter.',
        '**Text** in drei bis vier Absätzen, dann „Mit freundlichen Grüßen“ und die Unterschrift.',
      ],
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Die Kennziffer gehört in den Betreff',
      text: 'Wenn die Stellenanzeige eine Kennziffer oder Referenznummer nennt, übernehmen Sie sie in die Betreffzeile. Sie dient der Personalabteilung dazu, Ihre Bewerbung der richtigen Stelle zuzuordnen — gerade in Unternehmen, die viele Stellen gleichzeitig ausschreiben.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Der Einstieg: nicht „hiermit bewerbe ich mich“',
    },
    {
      type: 'paragraph',
      text: '„Hiermit bewerbe ich mich auf die von Ihnen ausgeschriebene Stelle als …“ ist der häufigste erste Satz deutscher Anschreiben. Er sagt nichts, was der Betreff nicht schon gesagt hat, und verschenkt den Platz, den die Leserin am aufmerksamsten liest.',
    },
    {
      type: 'paragraph',
      text: 'Nutzen Sie den ersten Satz für die Verbindung zwischen Stelle und Ihnen. „Sie suchen eine Projektmanagerin, die Ihre Einführung von SAP S/4HANA im Vertrieb begleitet — genau das habe ich in den letzten zwei Jahren für einen Maschinenbauer mit 1.200 Mitarbeitenden getan.“ Nach diesem Satz weiß die Leserin, warum sie weiterlesen sollte.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Der Hauptteil: Belege statt Eigenschaften',
    },
    {
      type: 'paragraph',
      text: 'Der zweite Absatz entscheidet, und er misslingt am häufigsten. Er reiht Eigenschaften aneinander — „teamfähig, belastbar, zuverlässig“ —, statt sie zu zeigen. Eine behauptete Eigenschaft hat keinen Wert, weil jede Bewerbung sie behauptet. Eine Situation, in der sie sichtbar wurde, ist ein Argument.',
    },
    {
      type: 'table',
      head: ['Was oft dasteht', 'Warum es nicht wirkt', 'Was stattdessen wirkt'],
      rows: [
        [
          'Hiermit bewerbe ich mich auf …',
          'Wiederholt den Betreff, verschenkt den ersten Satz',
          'Direkt die Verbindung zwischen Stelle und Erfahrung',
        ],
        [
          'Ich bin teamfähig und belastbar.',
          'Behauptung, die jede Bewerbung enthält',
          'Eine Situation, in der genau das ein Ergebnis hatte',
        ],
        [
          'Ihr renommiertes Unternehmen …',
          'Passt auf jedes Unternehmen',
          'Etwas Konkretes: ein Produkt, ein Projekt, ein Markt',
        ],
        [
          'Über eine Einladung würde ich mich sehr freuen.',
          'Höflich, aber austauschbar',
          'Eintrittstermin, gefragte Gehaltsvorstellung, dann der Gruß',
        ],
      ],
    },
    {
      type: 'heading',
      level: 2,
      text: 'Der Schluss: was die Anzeige verlangt',
    },
    {
      type: 'paragraph',
      text: 'Fragt die Anzeige nach dem frühestmöglichen Eintrittstermin oder einer Gehaltsvorstellung, gehören beide in den letzten Absatz. Fehlt eine ausdrücklich verlangte Angabe, fällt das auf — manchmal mehr als jeder Inhalt. Die Gehaltsvorstellung nennen Sie als Jahresbruttogehalt. Danach ein Satz zum Gespräch, „Mit freundlichen Grüßen“, Unterschrift.',
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Der Fehler, der sofort aussortiert',
      text: 'Der Name eines anderen Unternehmens im Text. Das ist der Preis eines wiederverwendeten Anschreibens ohne gründliches Korrekturlesen, und er ist nicht verhandelbar. Suchen Sie vor jedem Versand im Dokument nach dem Namen des vorherigen Unternehmens.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Ein Anschreiben, das zum Lebenslauf passt',
    },
    {
      type: 'paragraph',
      text: 'Die Bewerbungsmappe wird als Ganzes gelesen. Ein sorgfältig gestalteter Lebenslauf neben einem Anschreiben in anderer Schrift und anderem Layout wirkt wie zwei Dokumente, die schnell zusammengelegt wurden. Der Editor dieser Seite hat ein [Anschreiben eingebaut](/de/lebenslauf-erstellen): Es übernimmt Schriften, Farbe und Ränder des Lebenslaufs, setzt den Betreff in der deutschen Form „Bewerbung als …“ und wird als erste Seite desselben PDFs exportiert.',
    },
    {
      type: 'checklist',
      items: [
        'Betreff mit der genauen Stellenbezeichnung und, falls vorhanden, der Kennziffer',
        'Eine namentliche Anrede, wo immer möglich',
        'Ein erster Satz, der die Stelle mit Ihrer Erfahrung verbindet',
        'Ein Beleg mit Zahlen statt einer Reihe von Eigenschaften',
        'Eintrittstermin und Gehaltsvorstellung, wenn die Anzeige danach fragt',
        'Eine Seite, und kein Name eines anderen Unternehmens',
      ],
    },
    {
      type: 'paragraph',
      text: 'Anschreiben und Kurzprofil beantworten dieselbe Frage in zwei Formaten: der Ratgeber [Kurzprofil im Lebenslauf](/de/ratgeber/kurzprofil-lebenslauf) behandelt die Fassung in drei Zeilen.',
    },
  ],
  related: ['kurzprofil-lebenslauf', 'lebenslauf-aufbau', 'ausbildung-bewerbung'],
};

export default post;
