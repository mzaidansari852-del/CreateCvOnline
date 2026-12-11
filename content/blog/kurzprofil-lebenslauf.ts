import type { BlogPost } from '@/types/blog';

import { redaktionDe } from './authors';

const post: BlogPost = {
  slug: 'kurzprofil-lebenslauf',
  locale: 'de',
  title: 'Kurzprofil im Lebenslauf: drei Zeilen, die zählen',
  description:
    'Wozu das Kurzprofil im Lebenslauf dient, was in drei bis fünf Zeilen hineingehört und warum austauschbare Adjektive es unsichtbar machen. Mit umgeschriebenen Beispielen.',
  excerpt:
    'Das Kurzprofil ist der Teil des Lebenslaufs, den jeder liest — auch wer sonst nichts liest. Und es ist der Teil, der am häufigsten mit Eigenschaften gefüllt wird, die jeder Bewerber für sich beansprucht.',
  category: 'Bewerbungsunterlagen',
  tags: ['Kurzprofil', 'Lebenslauf', 'Bewerbung'],
  publishedAt: '2026-12-11',
  updatedAt: '2026-12-11',
  readingMinutes: 0, // wird von lib/blog.ts aus dem Text berechnet — bei 0 lassen.
  author: redaktionDe,
  faq: [
    {
      question: 'Braucht ein deutscher Lebenslauf ein Kurzprofil?',
      answer:
        'Vorgeschrieben ist es nicht, und lange war es in Deutschland unüblich. Inzwischen ist es weit verbreitet, weil es genau das leistet, was der tabellarische Lebenslauf nicht leistet: in zwei Sekunden zu sagen, wer Sie beruflich sind und was Sie suchen. Für Berufserfahrene, Quereinsteiger und Berufseinsteiger lohnt es sich gleichermaßen.',
    },
    {
      question: 'Stichpunkte oder Fließtext?',
      answer:
        'Beides funktioniert. Fließtext in zwei, drei Sätzen liest sich flüssiger; drei Stichpunkte sind schneller zu erfassen. Entscheidend ist nicht die Form, sondern dass jede Zeile eine Information enthält, die nicht auf jeden Bewerber zutrifft.',
    },
    {
      question: 'Wie lang darf das Kurzprofil sein?',
      answer:
        'Drei bis fünf Zeilen, also etwa 40 bis 70 Wörter. Länger wird es zu einem Absatz, den der Leser überspringt; kürzer wird es zu einer zweiten Berufsbezeichnung. Es muss in wenigen Sekunden zu lesen sein.',
    },
    {
      question: 'Muss das Kurzprofil für jede Bewerbung angepasst werden?',
      answer:
        'Zumindest die Stellenbezeichnung und ein, zwei Begriffe aus der Ausschreibung. Das kostet wenige Minuten und verändert, was die Leserin zuerst sieht — und was eine Bewerbungssoftware findet, die den Lebenslauf nach den Begriffen der Stellenanzeige durchsucht.',
    },
  ],
  body: [
    {
      type: 'paragraph',
      text: 'Das Kurzprofil ist die einzige Stelle im Lebenslauf, die garantiert jeder liest. Die Personalerin, die die Bewerbung nach zehn Sekunden zur Seite legt, hat es gelesen. Der Fachbereichsleiter, der sie zum Gespräch einlädt, auch. Hier entscheidet sich, ob der Rest gelesen wird.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Warum die meisten Kurzprofile unsichtbar sind',
    },
    {
      type: 'paragraph',
      text: '„Engagierte und teamfähige Fachkraft mit ausgeprägter Kommunikationsstärke und hoher Einsatzbereitschaft.“ Dieser Satz steht in ähnlicher Form auf einem großen Teil aller Lebensläufe. Er nennt weder einen Beruf noch eine Erfahrung noch ein Ziel. Wer ihn hundertmal gelesen hat, liest ihn nicht mehr.',
    },
    {
      type: 'paragraph',
      text: 'Das Problem sind die Adjektive. Eine Eigenschaft, die jeder für sich beansprucht, unterscheidet niemanden. Was unterscheidet, sind Fakten: ein Beruf, eine Dauer, ein Umfang, ein Ergebnis.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Ein Aufbau in drei Schritten',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        '**Wer Sie beruflich sind.** Beruf und Erfahrung: „Logistikleiter mit 9 Jahren Erfahrung im E-Commerce-Lager“.',
        '**Ein Beleg.** Eine Größenordnung, die Ihre Erfahrung messbar macht: „Verantwortung für bis zu 15.000 Sendungen täglich und ein Team von 30“.',
        '**Was Sie suchen.** Die angestrebte Stelle, möglichst mit den Begriffen der Ausschreibung: „Ich möchte den Aufbau eines neuen Standorts leiten.“',
      ],
    },
    {
      type: 'paragraph',
      text: 'Zusammen: „Logistikleiter mit 9 Jahren Erfahrung im E-Commerce-Lager, verantwortlich für bis zu 15.000 Sendungen täglich und ein Team von 30. Ich möchte den Aufbau eines neuen Standorts leiten.“ Rund dreißig Wörter, und die Leserin weiß, mit wem sie es zu tun hat.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Vorher, nachher',
    },
    {
      type: 'table',
      head: ['Profil', 'Austauschbares Kurzprofil', 'Umgeschriebenes Kurzprofil'],
      rows: [
        [
          'Sachbearbeiterin',
          'Strukturierte und zuverlässige Mitarbeiterin mit hoher Auffassungsgabe.',
          'Sachbearbeiterin Kreditorenbuchhaltung, 6 Jahre im Mittelstand, rund 800 Eingangsrechnungen im Monat. Ich suche eine Stelle mit Verantwortung für den Monatsabschluss.',
        ],
        [
          'Berufseinsteiger',
          'Motivierter Absolvent auf der Suche nach einer spannenden Herausforderung.',
          'B.Sc. Wirtschaftsinformatik (2026), Werkstudent im IT-Support eines Versicherers. Ich suche den Einstieg als Junior-Systemadministrator.',
        ],
        [
          'Quereinsteigerin',
          'Leidenschaftliche Quereinsteigerin mit großer Begeisterung für Daten.',
          'Ehemalige Lehrerin, Weiterbildung Data Analytics (2026), drei Auswertungsprojekte mit echten Daten. Ich suche eine Stelle als Junior Data Analyst.',
        ],
      ],
    },
    {
      type: 'paragraph',
      text: 'Gerade für Berufseinsteiger und Quereinsteiger trägt das Kurzprofil mehr als für alle anderen: Es erklärt, was der Werdegang darunter allein nicht erklärt. Für die Bewerbung um einen Ausbildungsplatz gilt das besonders — siehe [Bewerbung für eine Ausbildung](/de/ratgeber/ausbildung-bewerbung).',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Für jede Bewerbung anpassen',
    },
    {
      type: 'paragraph',
      text: 'Ein Kurzprofil schreibt man nicht einmal für immer. Die genaue Stellenbezeichnung aus der Anzeige und ein, zwei ihrer zentralen Begriffe zu übernehmen, dauert wenige Minuten und dient zwei Lesern zugleich: der Personalerin, die ihren Bedarf sofort wiedererkennt, und der Bewerbungssoftware, die den Lebenslauf nach genau diesen Begriffen durchsucht. Wie diese Software arbeitet, erklärt die Seite [ATS-Lebenslauf](/de/ats-lebenslauf).',
    },
    {
      type: 'callout',
      tone: 'success',
      title: 'Wenn das leere Blatt blockiert',
      text: 'Der [Lebenslauf mit KI](/de/lebenslauf-mit-ki) stellt rund zehn Fragen zu Ihrem Werdegang und schreibt daraus Kurzprofil, Stichpunkte und Daten — und entfernt danach jede Zahl, die Sie nicht selbst genannt haben. Ein Ausgangspunkt zum Überarbeiten, kein fertiger Text zum Abschicken.',
    },
    {
      type: 'checklist',
      items: [
        'Beruf und Erfahrung in den ersten Wörtern',
        'Mindestens eine echte Größenordnung: Dauer, Menge, Budget, Team',
        'Die angestrebte Stelle, mit der Bezeichnung aus der Anzeige',
        'Keine Eigenschaft, die jeder Bewerber schreiben könnte',
        'Drei bis fünf Zeilen, nicht mehr',
      ],
    },
    {
      type: 'paragraph',
      text: 'Das Kurzprofil und das Anschreiben beantworten dieselbe Frage in zwei Längen: Die ausführliche Fassung behandelt [Anschreiben: Aufbau, Länge und was nicht hineingehört](/de/ratgeber/anschreiben).',
    },
  ],
  related: ['anschreiben', 'lebenslauf-aufbau', 'luecken-im-lebenslauf'],
};

export default post;
