import Menue, { type Andere } from './Menue';

// Cabecera compartida por las dos páginas (Damen / Herren): la marca (vuelve a la portada) y el menú.
// Enlaces de ruta con <a> normal (recarga completa) para que el motor de scroll/portal arranque limpio en cada página.
export default function Kopf({ items, andere }: { items: [string, string][]; andere: Andere }) {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between px-4 pt-4 md:px-8 md:pt-6">
      <a href="/" className="kopf-pille pointer-events-auto relative z-20 font-display text-xl leading-none md:text-2xl" aria-label="Zur Startseite">
        Braidz<em>&apos;n</em> Tips
      </a>
      <Menue items={items} andere={andere} />
    </header>
  );
}
