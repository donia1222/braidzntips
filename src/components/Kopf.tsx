// Cabecera compartida por las dos páginas (Damen / Herren).
// La marca lleva a la portada de elección; un botón salta a la otra sección; y el de siempre, Termin.
// Enlaces de ruta con <a> normal (recarga completa) para que el motor de scroll/portal arranque limpio en cada página.
export default function Kopf({ otherHref, otherLabel }: { otherHref: string; otherLabel: string }) {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between px-4 pt-4 md:px-8 md:pt-6">
      <a href="/" className="kopf-pille pointer-events-auto font-display text-xl leading-none md:text-2xl" aria-label="Zur Startseite">
        Braidz<em>&apos;n</em> Tips
      </a>
      <div className="pointer-events-auto flex items-center gap-2 md:gap-3">
        <a href={otherHref} className="btn btn-glas">
          {otherLabel}
        </a>
        <a href="#termin" className="btn btn-rose">
          Termin
          <span className="hidden md:inline">anfragen</span>
        </a>
      </div>
    </header>
  );
}
