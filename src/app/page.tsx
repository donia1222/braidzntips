import Loader from '../components/Loader';
import PortalWorld from '../components/PortalWorld';
import Intro from '../components/Intro';
import Kapitel from '../components/Kapitel';
import Naegel from '../components/Naegel';
import Band from '../components/Band';
import UeberJoana from '../components/UeberJoana';
import Termin from '../components/Termin';
import Fuss from '../components/Fuss';
import { damen, herren } from '../data/inhalt';

// Portal (el aro del espejo) intacto. El resto del cuerpo es propio de Joana: intro, pelo damen/herren, uñas, quién soy.
export function Seite({ version = 'b' }: { version?: 'a' | 'b' }) {
  return (
    <>
      <Loader />
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between px-4 pt-4 md:px-8 md:pt-6">
        <a href="#start" className="kopf-pille pointer-events-auto font-display text-xl leading-none md:text-2xl">
          Braidz<em>&apos;n</em> Tips
        </a>
        <a href="#termin" className="btn btn-rose pointer-events-auto">
          Termin
          <span className="hidden md:inline">anfragen</span>
        </a>
      </header>
      <main>
        <PortalWorld version={version} />
        <Intro />
        <Kapitel data={damen} />
        <Kapitel data={herren} invert dunkel />
        <Naegel />
        <Band />
        <UeberJoana />
        <Termin />
      </main>
      <Fuss />
    </>
  );
}

export default function Home() {
  return <Seite />;
}
