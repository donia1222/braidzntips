import { naegel } from '../data/inhalt';

// Sección de uñas: cabecera + rejilla de trabajos. Fondo crema con un toque rosado.
export default function Naegel() {
  return (
    <section id={naegel.id} className="bg-linear-to-b from-creme to-blush text-kakao">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="grid items-end gap-6 md:grid-cols-[1.1fr_0.9fr] md:gap-12">
          <div data-reveal>
            <p className="text-[11px] font-semibold tracking-[0.3em] text-rose uppercase">{naegel.eyebrow}</p>
            <h2 className="mt-4 text-[clamp(2.1rem,6vw,3.75rem)] leading-[0.98] whitespace-pre-line">{naegel.titel}</h2>
          </div>
          <div data-reveal className="md:pb-2">
            <p className="max-w-md text-base leading-relaxed text-kakao/70">{naegel.text}</p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              {naegel.punkte.map((p) => (
                <span key={p} className="rounded-full bg-kakao/5 px-3.5 py-1.5 text-xs font-semibold text-mokka ring-1 ring-kakao/10">
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 md:mt-16 md:grid-cols-4 md:gap-5">
          {naegel.fotos.map((f) => (
            <figure key={f.src} data-reveal className="velo-reveal group relative aspect-[4/5] overflow-hidden rounded-2xl bg-creme shadow-[0_22px_48px_-30px_rgb(36_21_15/0.55)] ring-1 ring-kakao/5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={f.src} alt={f.alt} loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]" />
              <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-rose/25 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </figure>
          ))}
        </div>

        <div data-reveal className="mt-10 flex flex-wrap items-center justify-center gap-4 md:mt-14">
          <a href="#termin" className="btn btn-rose">Nagel-Termin anfragen</a>
          <span className="text-sm font-semibold text-kakao/70">{naegel.preis}</span>
        </div>
      </div>
    </section>
  );
}
