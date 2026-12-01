import type { Metadata } from 'next';
import Rechtstext from '../../components/Rechtstext';

export const metadata: Metadata = {
  title: "Impressum · Braidz'n Tips",
  robots: 'noindex, follow',
};

export default function Impressum() {
  return (
    <Rechtstext titel="Impressum">
      <section>
        <h2>Angaben zum Unternehmen</h2>
        <p>
          <strong>Braidz&apos;n Tips</strong>
          <br />
          Inhaberin: Joana Alcantara
          <br />
          Poskahalda 3
          <br />
          9495 Triesen
          <br />
          Fürstentum Liechtenstein
        </p>
      </section>

      <section>
        <h2>Kontakt</h2>
        <p>
          Telefon: <a href="tel:+41787001755">+41 78 700 17 55</a>
          <br />
          E-Mail: <a href="mailto:info@braidzntips.li">info@braidzntips.li</a>
          <br />
          Instagram: <a href="https://instagram.com/braidzntips" target="_blank" rel="noopener">@braidzntips</a>
        </p>
      </section>

      <section>
        <h2>Rechtsform</h2>
        <p>Einzelunternehmen. Verantwortlich für den Inhalt dieser Website ist Joana Alcantara.</p>
      </section>

      <section>
        <h2>Haftung für Inhalte</h2>
        <p>
          Die Inhalte dieser Website werden mit grösster Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit
          und Aktualität der Inhalte kann jedoch keine Gewähr übernommen werden. Preise und Angaben sind Richtwerte
          und können sich ändern.
        </p>
      </section>

      <section>
        <h2>Haftung für Links</h2>
        <p>
          Diese Website enthält Links zu externen Seiten Dritter (z. B. Instagram, Facebook, WhatsApp, Google Maps).
          Auf deren Inhalte haben wir keinen Einfluss und übernehmen dafür keine Haftung. Für die Inhalte der
          verlinkten Seiten ist stets der jeweilige Anbieter verantwortlich.
        </p>
      </section>

      <section>
        <h2>Urheberrecht</h2>
        <p>
          Die auf dieser Website gezeigten Fotos stammen von Braidz&apos;n Tips und zeigen eigene Arbeiten. Inhalte
          und Bilder dürfen nicht ohne vorherige Zustimmung verwendet werden.
        </p>
      </section>

      <p className="text-sm text-kakao/55 italic">
        Dies ist eine Standard-Vorlage. Bei Bedarf rechtlich prüfen lassen.
      </p>
    </Rechtstext>
  );
}
