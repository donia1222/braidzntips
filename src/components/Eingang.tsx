import type { CSSProperties } from 'react';

// Portada: la marca arriba y dos tarjetas (For Her / For Him) con su foto, y el botón de entrar debajo de la foto,
// bien visible. Fondo claro (creme → blush) como el cuerpo de la web; tipografía Bodoni (font-display).

const paneles = [
  {
    href: '/damen',
    foto: '/fotos/damen/feature.webp',
    gross: 'For Her',
    klein: 'Damen',
    eyebrow: 'Braids · Nails',
    alt: 'Lange Box Braids in Karamell, von Joana geflochten',
  },
  {
    href: '/herren',
    foto: '/fotos/herren/karte.webp',
    gross: 'For Him',
    klein: 'Herren',
    eyebrow: 'Cornrows · Twists',
    alt: 'Junger Mann mit frischen Cornrows im Studio',
  },
];

export default function Eingang() {
  return (
    <main className="relative flex min-h-svh flex-col overflow-hidden bg-linear-to-b from-creme to-blush text-kakao">
      {/* Brillo cálido de fondo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(230_122_95/0.16),transparent)]"
      />

      <header className="relative px-6 pt-10 text-center md:pt-16" data-reveal>
        <p className="text-[11px] font-semibold tracking-[0.34em] text-mokka uppercase">Braids · Nails · Liechtenstein</p>
        <h1 className="mt-4 font-display text-[clamp(2.8rem,8vw,4.75rem)] leading-[0.95]">
          Braidz<em>&apos;n</em> Tips
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base text-kakao/70 md:text-lg">Wähle deinen Bereich und tritt ein.</p>
      </header>

      <div className="relative mx-auto mt-8 grid w-full max-w-3xl grid-cols-1 gap-4 px-5 sm:grid-cols-2 md:mt-12 md:gap-7">
        {paneles.map((p, i) => (
          <a
            key={p.href}
            href={p.href}
            data-reveal
            style={{ '--d': `${120 + i * 120}ms` } as CSSProperties}
            className="group rounded-[2rem] bg-creme/70 p-3 shadow-[0_30px_60px_-36px_rgb(36_21_15/0.55)] ring-1 ring-kakao/8 transition-transform duration-500 ease-out hover:-translate-y-1"
          >
            <div className="relative aspect-[2/1] overflow-hidden rounded-[1.5rem] sm:aspect-[4/5]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.foto}
                alt={p.alt}
                className="size-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
              />
              <span className="absolute top-3 left-3 rounded-full bg-kakao/70 px-3 py-1.5 text-[10px] font-semibold tracking-[0.24em] text-creme uppercase backdrop-blur-sm">
                {p.eyebrow}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 px-2 pt-4 pb-1.5">
              <div>
                <p className="font-display text-[2rem] leading-none md:text-[2.4rem]">{p.gross}</p>
                <p className="mt-1.5 text-[11px] font-semibold tracking-[0.3em] text-rose uppercase">{p.klein}</p>
              </div>
              <span className="btn btn-rose shrink-0">
                Eintreten
                <svg viewBox="0 0 24 24" className="size-4 transition-transform duration-500 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </div>
          </a>
        ))}
      </div>

      <footer className="relative mt-auto px-6 pt-12 pb-8 text-center text-xs text-kakao/55">
        Poskahalda 3 · 9495 Triesen · Liechtenstein &nbsp;·&nbsp;{' '}
        <a href="https://instagram.com/braidzntips" target="_blank" rel="noopener" className="hover:text-rose">
          @braidzntips
        </a>
      </footer>
    </main>
  );
}
