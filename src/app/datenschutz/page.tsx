import type { Metadata } from 'next';
import Rechtstext from '../../components/Rechtstext';

export const metadata: Metadata = {
  title: "Datenschutz · Braidz'n Tips",
  robots: 'noindex, follow',
};

export default function Datenschutz() {
  return (
    <Rechtstext titel="Datenschutzerklärung">
      <section>
        <h2>Verantwortliche Stelle</h2>
        <p>
          Joana Alcantara &middot; Braidz&apos;n Tips
          <br />
          Poskahalda 3, 9495 Triesen, Liechtenstein
          <br />
          <a href="mailto:info@braidzntips.li">info@braidzntips.li</a> &middot;{' '}
          <a href="tel:+41787001755">+41 78 700 17 55</a>
        </p>
      </section>

      <section>
        <h2>Grundsatz</h2>
        <p>
          Der Schutz deiner persönlichen Daten ist uns wichtig. Wir verarbeiten personenbezogene Daten nur, soweit
          dies für den Betrieb dieser Website und für die Beantwortung deiner Anfragen nötig ist, und halten uns an
          die geltenden Datenschutzvorschriften.
        </p>
      </section>

      <section>
        <h2>Welche Daten wir verarbeiten</h2>
        <p>
          Diese Website hat <strong>kein Kontaktformular</strong> und speichert selbst keine Eingaben. Wenn du uns
          über WhatsApp, E-Mail, Telefon, Instagram oder Facebook kontaktierst, verarbeiten wir die dabei
          übermittelten Angaben (z. B. Name, Telefonnummer, Nachricht) ausschliesslich, um deine Anfrage zu
          beantworten und einen Termin zu vereinbaren.
        </p>
      </section>

      <section>
        <h2>Hosting und Server-Logs</h2>
        <p>
          Diese Website wird bei <strong>Vercel</strong> gehostet. Beim Aufruf werden aus technischen Gründen Daten
          wie IP-Adresse, Datum, Uhrzeit und Browsertyp in Server-Logs verarbeitet. Diese dienen dem sicheren
          Betrieb der Website und werden nicht zu deiner Identifizierung verwendet.
        </p>
      </section>

      <section>
        <h2>Cookies und Tracking</h2>
        <p>
          Diese Website setzt <strong>keine Cookies zu Analyse- oder Marketingzwecken</strong> und verwendet keine
          Tracking-Dienste wie Google Analytics. Die verwendeten Schriften werden lokal eingebunden – es findet kein
          externer Abruf bei Google Fonts statt.
        </p>
      </section>

      <section>
        <h2>Externe Dienste und Links</h2>
        <p>
          Über Schaltflächen und Links kannst du zu Instagram und Facebook (Meta Platforms), WhatsApp (Meta) sowie
          Google Maps gelangen. Erst wenn du einen solchen Link anklickst, werden Daten an den jeweiligen Anbieter
          übertragen. Es gelten dann dessen Datenschutzbestimmungen.
        </p>
      </section>

      <section>
        <h2>Deine Rechte</h2>
        <p>
          Du hast das Recht auf Auskunft über die zu dir gespeicherten Daten sowie auf Berichtigung oder Löschung.
          Wende dich dafür einfach an <a href="mailto:info@braidzntips.li">info@braidzntips.li</a>.
        </p>
      </section>

      <p className="text-sm text-kakao/55 italic">
        Dies ist eine Standard-Vorlage. Bei Bedarf rechtlich prüfen lassen.
      </p>
    </Rechtstext>
  );
}
