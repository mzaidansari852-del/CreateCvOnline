import type { Metadata } from 'next';
import Link from 'next/link';

import { CookieSettingsButton } from '@/components/analytics/ConsentBanner';
import { LegalDocument, type LegalSection } from '@/components/marketing/LegalDocument';
import { pageMetadata } from '@/lib/seo/metadata';
import { site } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: 'Cookiebeleid',
  description: `Welke cookies en welke lokale opslag ${site.name} gebruikt: welke, waarvoor, hoe lang en hoe je ze uitzet.`,
  path: '/nl/cookies',
  locale: 'nl',
});

/** Rendered inside `Prose`, so the plain table below picks up its own styling. */
function CookieTable({
  caption,
  rows,
}: {
  caption: string;
  rows: { name: string; purpose: string; type: string; duration: string }[];
}) {
  return (
    // `overflow-x-auto` on the wrapper: four columns of prose cannot fit a 360px screen, and
    // the alternative to a scrolling table is a horizontally scrolling document.
    <div className="my-6 overflow-x-auto rounded-xl border border-ink-200">
      <table className="w-full border-collapse text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-ink-50">
          <tr>
            {['Naam', 'Doel', 'Soort', 'Bewaartermijn'].map((heading) => (
              <th
                key={heading}
                scope="col"
                className="border-b border-ink-200 px-4 py-2.5 font-semibold text-ink-950"
              >
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name} className="border-b border-ink-100 last:border-0">
              <th scope="row" className="px-4 py-2.5 align-top font-mono text-[13px] text-ink-900">
                {row.name}
              </th>
              <td className="px-4 py-2.5 align-top text-ink-700">{row.purpose}</td>
              <td className="px-4 py-2.5 align-top text-ink-700">{row.type}</td>
              <td className="px-4 py-2.5 align-top text-ink-700">{row.duration}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const SECTIONS: LegalSection[] = [
  {
    id: 'summary',
    title: 'Waar deze pagina over gaat',
    body: (
      <>
        <p>
          Een overzicht van alles wat {site.domain} in je browser kan zetten: cookies, maar ook
          lokale opslag, die geen cookie is en die de meeste beleidsstukken onvermeld laten.
        </p>
        <p>
          Het uitgangspunt is eenvoudig: één strikt noodzakelijk cookie om ingelogd te blijven,
          één cookie voor je taalkeuze, en verder niets zolang je het betaalvenster niet opent.
          Bezoekersstatistieken zijn optioneel en alleen actief als de exploitant ze heeft
          ingesteld.
        </p>
        <p>
          Er worden hier geen advertenties getoond, en we gebruiken geen retargeting of
          social-mediapixels. Twee dingen zijn optioneel: bezoekersstatistieken (Google
          Analytics) en de conversiemeting van Google Ads, die laat zien welke van onze
          advertenties tot een aanmelding leidde. Ze starten pas als je in de cookiebanner op
          “Accepteren” klikt.
        </p>
      </>
    ),
  },
  {
    id: 'essential',
    title: 'Het sessiecookie',
    body: (
      <>
        <p>
          <code>__session</code> is het enige onmisbare cookie. Het bevat een
          Firebase-sessietoken waarmee de server weet dat het verzoek van jou komt. Zonder dat
          blijf je niet ingelogd: elke pagina zou opnieuw om je gegevens vragen.
        </p>
        <p>
          Het is gemarkeerd als <code>httpOnly</code>, dus geen enkel script op de pagina kan
          het lezen, en het wordt verwijderd zodra je uitlogt. Het dient geen enkele meting en
          geen profilering.
        </p>
        <p>
          Omdat het strikt noodzakelijk is voor een dienst die je uitdrukkelijk hebt gevraagd,
          valt het onder de uitzondering op de toestemmingsplicht in artikel 11.7a van de
          Telecommunicatiewet.
        </p>
      </>
    ),
  },
  {
    id: 'analytics',
    title: 'Analytische cookies (optioneel)',
    body: (
      <>
        <p>
          Heeft de exploitant van deze omgeving een Google Analytics-meet-id ingesteld, dan
          worden de cookies <code>_ga</code> en <code>_ga_&lt;id&gt;</code> geplaatst. Ze tellen
          bezoeken en onderscheiden de ene browser van de andere.
        </p>
        <p>
          Voor het werken van de dienst zijn ze niet nodig en{' '}
          <strong>ze worden alleen geplaatst als je in de cookiebanner op “Accepteren”
          klikt</strong>. Weigeren is net zo één klik als accepteren, en je kunt je keuze altijd
          wijzigen: later weigeren verwijdert deze cookies. Je keuze wordt 6 maanden bewaard in
          het cookie <code>cvo_consent</code>, daarna vraagt de banner het opnieuw.
        </p>
        <p>
          <CookieSettingsButton label="Cookie-instellingen wijzigen" />
        </p>
        <p>
          De inhoud van je cv’s gaat nooit naar een statistiektool. Wat gemeten wordt zijn
          bekeken pagina’s, geen documenten.
        </p>
      </>
    ),
  },
  {
    id: 'payment',
    title: 'Betalen: hier wordt geen cookie geplaatst',
    body: (
      <>
        <p>
          Een abonnement kopen brengt je naar een andere website. Een klik op de koopknop
          stuurt je naar onze betaaldienst PayPal; het hele afrekenen — het kaartformulier, de
          betaling, de bon — gebeurt daar op <code>paypal.com</code> en niet op {site.domain}.
        </p>
        <p>
          Alleen de betaalpagina (<code>/payment/checkout</code>) laadt het script van PayPal, om
          de knoppen te tonen en het kaartformulier in de pagina te openen. Dat formulier is een
          venster van PayPal, geladen van <code>paypal.com</code>: wat je daar invult gaat naar
          PayPal, niet naar ons. Op dit domein wordt geen cookie van PayPal gezet. PayPal plaatst eigen
          cookies op zijn eigen domein terwijl je daar betaalt, voor het volgen van de
          bestelling en zijn
          fraudecontroles. Wij kunnen ze niet lezen en niet sturen; hun duur en doel vallen
          onder het beleid van PayPal, dat hier voor zijn eigen betalingsverwerking zelf
          verwerkingsverantwoordelijke is.
        </p>
      </>
    ),
  },
  {
    id: 'local-storage',
    title: 'Lokale opslag, die geen cookie is',
    body: (
      <>
        <p>
          Twee dingen staan in de <code>localStorage</code> van je browser in plaats van in een
          cookie. Dat verschil is belangrijk: wat in <code>localStorage</code> staat wordt nooit
          naar de server gestuurd, het blijft op je apparaat.
        </p>
        <ul>
          <li>Je standaardinstellingen voor een nieuw cv — papierformaat en gekozen sjabloon.</li>
          <li>
            Een reservekopie van het cv dat je aan het bewerken bent, weggeschreven wanneer
            opslaan mislukt, zodat je je werk niet kwijtraakt als de verbinding wegvalt. Die
            wordt je bij het opnieuw openen aangeboden en daarna gewist.
          </li>
        </ul>
        <p>
          Sitegegevens wissen in je browser verwijdert allebei. Je cv dat op de server staat
          blijft ongemoeid.
        </p>
      </>
    ),
  },
  {
    id: 'table',
    title: 'De volledige lijst',
    body: (
      <>
        <p>
          Alles wat de site in je browser kan opslaan, in één tabel. {site.domain} plaatst
          verder niets.
        </p>
        <CookieTable
          caption="Elk cookie en opslagitem dat deze site gebruikt, met doel, soort en bewaartermijn"
          rows={[
            {
              name: '__session',
              purpose:
                'Houdt je ingelogd. Bevat een Firebase-sessietoken dat bij elke serverrendering en elke API-aanroep wordt gecontroleerd.',
              type: 'Eigen cookie · strikt noodzakelijk · httpOnly',
              duration:
                'SESSION_COOKIE_DAYS, standaard 5 dagen (maximaal 14). Verwijderd bij uitloggen.',
            },
            {
              name: 'cvo_locale',
              purpose:
                'Onthoudt in welke taal je de site leest, zodat registreren vanaf een Nederlandse pagina je niet in een Engelse omgeving laat belanden. Wordt alleen geschreven bij een navigatie naar een vertaalde pagina en alleen als de waarde verandert. Bevat niets anders dan een taalcode.',
              type: 'Eigen cookie · functioneel · leesbaar voor scripts op de pagina',
              duration: '1 jaar',
            },
            {
              name: 'cvo_consent',
              purpose:
                'Onthoudt je antwoord op de cookiebanner: “granted” of “denied”, verder niets. Zonder dit cookie zou de banner op elke pagina verschijnen.',
              type: 'Eigen cookie · strikt noodzakelijk · leesbaar voor scripts op de pagina',
              duration: '6 maanden',
            },
            {
              name: '_ga',
              purpose:
                'Google Analytics: onderscheidt de ene browser van de andere. Wordt alleen geplaatst na je toestemming in de cookiebanner.',
              type: 'Eigen cookie · statistieken · optioneel',
              duration: 'Standaard van Google, ongeveer 2 jaar',
            },
            {
              name: '_ga_<meet-id>',
              purpose:
                'Google Analytics: houdt de sessiestatus van de meting bij. Wordt alleen geplaatst na je toestemming in de cookiebanner.',
              type: 'Eigen cookie · statistieken · optioneel',
              duration: 'Standaard van Google, ongeveer 2 jaar',
            },
            {
              name: '_gcl_au',
              purpose:
                'Google Ads: koppelt een bezoek via een van onze advertenties aan een latere aanmelding, zodat we zien welke advertenties werken. Wordt alleen geplaatst na je toestemming in de cookiebanner.',
              type: 'Eigen cookie · advertentiemeting · optioneel',
              duration: '90 dagen',
            },
            {
              name: 'Geen betaalcookie',
              purpose:
                'Het afrekenen gebeurt op paypal.com, niet hier. PayPal plaatst eigen cookies op zijn eigen domein terwijl je daar betaalt — voortgang van de bestelling, fraude- en risicocontroles — onder het beleid van PayPal. Alleen de betaalpagina toont de knoppen en het kaartformulier van PayPal, in de eigen vensters van PayPal; op dit domein wordt geen betaalcookie geplaatst.',
              type: 'Niet door deze site geplaatst · niet op dit domein',
              duration: 'Niet van toepassing',
            },
            {
              name: 'createcvonline:preferences',
              purpose:
                'Dit is geen cookie. Een localStorage-item met je standaard papierformaat en je voorgekozen sjabloon. Wordt nooit in een netwerkverzoek meegestuurd.',
              type: 'localStorage · eigen · functioneel',
              duration: 'Tot je de sitegegevens voor dit domein wist',
            },
          ]}
        />
        <p>
          Een verwant detail dat geen cookie is: de interface en de cv-sjablonen halen hun
          lettertypen bij Google Fonts, dus je browser neemt bij het laden van een pagina
          contact op met Google. Dat verzoek plaatst geen cookie op ons domein, maar het is een
          verbinding met een derde partij en staat daarom voor de volledigheid ook in de{' '}
          <Link href="/nl/privacy">privacyverklaring</Link>.
        </p>
      </>
    ),
  },
  {
    id: 'managing',
    title: 'Hoe je ze beheert',
    body: (
      <>
        <p>
          Elke browser laat je de cookies van een site bekijken, blokkeren en verwijderen,
          meestal via het pictogram links van de adresbalk of in de privacyinstellingen.
        </p>
        <p>
          Eén nuttige waarschuwing: <code>__session</code> blokkeren logt je uit en maakt opnieuw
          inloggen onmogelijk, want dat cookie draagt je sessie. Analytische cookies blokkeren
          heeft daarentegen geen enkel effect op de werking van de dienst.
        </p>
        <p>
          Speciaal voor de statistieken biedt Google een opt-outextensie aan, en de gangbare
          contentblockers regelen het ook.
        </p>
      </>
    ),
  },
  {
    id: 'changes',
    title: 'Wijzigingen in dit beleid',
    body: (
      <p>
        Voegen we iets toe aan de lijst hierboven of halen we er iets af, dan wordt dit document
        tegelijk met die wijziging bijgewerkt, niet erna. De datum van de laatste wijziging staat
        boven aan de pagina.
      </p>
    ),
  },
];

export default function DutchCookiePolicyPage() {
  return (
    <LegalDocument
      locale="nl"
      title="Cookiebeleid"
      intro={`Alles wat ${site.domain} in je browser kan zetten, waarvoor, en hoe lang.`}
      summary={[
        <>
          Eén strikt noodzakelijk cookie om in te loggen, één taalcookie, en verder niets
          standaard.
        </>,
        <>
          Geen getoonde advertenties, geen retargeting, geen social-mediapixels. Google Analytics
          en Google Ads starten alleen als je ze accepteert in de cookiebanner.
        </>,
        <>Op deze site wordt geen betaalcookie geplaatst; er wordt betaald op paypal.com.</>,
        <>De inhoud van je cv’s gaat naar geen enkele statistiektool.</>,
      ]}
      sections={SECTIONS}
      relatedLinks={[
        { label: 'Privacyverklaring', href: '/nl/privacy' },
        { label: 'Algemene voorwaarden', href: '/nl/voorwaarden' },
        { label: 'Terugbetalingsbeleid', href: '/nl/terugbetaling' },
      ]}
    />
  );
}
