import type { Metadata } from 'next';
import Loader from '../../components/Loader';
import Kopf from '../../components/Kopf';
import PortalWorld from '../../components/PortalWorld';
import Intro from '../../components/Intro';
import Kapitel from '../../components/Kapitel';
import Naegel from '../../components/Naegel';
import Band from '../../components/Band';
import UeberJoana from '../../components/UeberJoana';
import Termin from '../../components/Termin';
import Fuss from '../../components/Fuss';
import Buchung from '../../components/Buchung';
import Preise from '../../components/Preise';
import { intro, damen } from '../../data/inhalt';
import { preiseDamen, kurzDamen } from '../../data/preise';

export const metadata: Metadata = {
  title: "Braidz'n Tips · Damen – Braids, Nails & Extensions",
};

// Página para Damen: el héroe del espejo intacto, y el cuerpo sin la parte de Herren.
export default function DamenSeite() {
  return (
    <>
      <Loader />
      <Kopf
        items={[
          ['Galerie', '#damen'],
          ['Nägel', '#naegel'],
          ['Über mich', '#ueber'],
          ['Preise', '#preise'],
        ]}
        andere={{ href: '/herren', label: 'Für Ihn', text: 'Cornrows & Barrel Twists', foto: '/fotos/herren/karte.webp' }}
      />
      <main>
        <PortalWorld version="b" />
        <Intro data={intro} />
        <Kapitel data={damen} />
        <Naegel />
        <Band />
        <UeberJoana />
        <Preise bloecke={preiseDamen} />
        <Termin preise={kurzDamen} />
      </main>
      <Buchung seite="damen" />
      <Fuss
        nav={[
          ['Haare', '#damen'],
          ['Nägel', '#naegel'],
          ['Preise', '#preise'],
          ['Termin', '#termin'],
          ['Nach oben', '#start'],
        ]}
      />
    </>
  );
}
