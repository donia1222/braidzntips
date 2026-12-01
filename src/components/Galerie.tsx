import { galerie } from '../data/galerie';

// Galería de trabajos reales de Joana. Rejilla sencilla (2 col. móvil, 4 col. escritorio), con zoom suave al pasar.
export default function Galerie() {
  return (
    <section id="galerie" aria-labelledby="galerie-titel" className="relative bg-creme py-24 text-kakao md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="text-[11px] font-semibold tracking-[0.32em] text-mokka uppercase">Galerie</p>
          <h2 id="galerie-titel" className="mt-2 text-[clamp(2rem,6vw,3.75rem)] leading-[0.95]">
            Frisch aus dem <em>Studio</em>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-kakao/70 md:text-base">
            Echte Arbeiten von Joana &ndash; Braids, Cornrows und Nail Art. Jeder Look von Hand gemacht.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 md:mt-16 md:grid-cols-4 md:gap-5">
          {galerie.map((g) => (
            <figure
              key={g.src}
              className="group relative aspect-[4/5] overflow-hidden rounded-[1.4rem] bg-blush shadow-[0_24px_50px_-30px_rgb(36_21_15/0.5)] ring-1 ring-kakao/5"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={g.src}
                alt={g.alt}
                loading="lazy"
                decoding="async"
                className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              />
              <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-kakao/15 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </figure>
          ))}
        </div>

        <div className="mt-10 text-center md:mt-14">
          <a
            href="https://instagram.com/braidzntips"
            target="_blank"
            rel="noopener"
            className="btn btn-rose"
          >
            Mehr auf Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
