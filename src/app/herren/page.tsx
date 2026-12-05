import type { Metadata } from 'next';
import Loader from '../../components/Loader';
import Kopf from '../../components/Kopf';
import PortalWorld from '../../components/PortalWorld';
import Intro from '../../components/Intro';
import Kapitel from '../../components/Kapitel';
import Band from '../../components/Band';
import UeberJoana from '../../components/UeberJoana';
import Termin from '../../components/Termin';
import Fuss from '../../components/Fuss';
import Buchung from '../../components/Buchung';
import Preise from '../../components/Preise';
import { introHerren, herren } from '../../data/inhalt';
import { preiseHerren, kurzHerren } from '../../data/preise';

export const metadata: Metadata = {
  title: "Braidz'n Tips · Herren – Cornrows & Braids",
};

// Página para Herren: héroe interactivo propio (3 imágenes, marcador mientras llegan) y el cuerpo en el mismo estilo.
export default function HerrenSeite() {
  return (
    <>
      <Loader />
      <Kopf
        items={[
          ['Galerie', '#herren'],
          ['Über mich', '#ueber'],
          ['Preise', '#preise'],
        ]}
        andere={{ href: '/damen', label: 'Für Sie', text: 'Braids, Nails & mehr', foto: '/fotos/damen/feature.webp' }}
      />
      <main>
        <PortalWorld version="h" />
        <Intro
          data={introHerren}
          heading={
            <>
              Cornrows, <em>sauber</em> geflochten.
            </>
          }
        />
        <Kapitel data={herren} />
        <Band />
        <UeberJoana />
        <Preise bloecke={preiseHerren} />
        <Termin preise={kurzHerren} />
      </main>
      <Buchung seite="herren" />
      <Fuss
        nav={[
          ['Haare', '#herren'],
          ['Preise', '#preise'],
          ['Termin', '#termin'],
          ['Nach oben', '#hstart'],
        ]}
      />
    </>
  );
}
