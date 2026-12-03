import type { CSSProperties } from 'react';
import type { Block } from '../data/preise';

// Lista de precios completa, por bloques (Haare / Nägel / Kids). Tarjetas claras con líneas de puntos, como la carta
// de precios del contacto. Fondo blush entre «Wer ich bin» (crema) y Termin (oscuro).
export default function Preise({ bloecke }: { bloecke: Block[] }) {
  return (
    <section id="preise" aria-labelledby="preise-titel" className="bg-blush text-kakao">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div data-reveal className="max-w-2xl">
          <p className="text-[11px] font-semibold tracking-[0.3em] text-rose uppercase">Preise</p>
          <h2 id="preise-titel" className="mt-4 text-[clamp(2.1rem,6vw,3.75rem)] leading-[0.98]">
            Klar und fair, <em>ohne Überraschungen</em>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-kakao/70">Alle Preise in CHF. «Stk.» ist die Anzahl Zöpfe.</p>
        </div>

        <div className="mt-14 flex flex-col gap-14 md:mt-16 md:gap-16">
          {bloecke.map((b) => (
            <div key={b.name}>
              <div data-reveal className="flex items-center gap-4">
                <h3 className="font-display text-2xl italic md:text-3xl">{b.name}</h3>
                <span aria-hidden="true" className="h-px flex-1 bg-kakao/12" />
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
                {b.gruppen.map((g, i) => (
                  <div
                    key={g.titel}
                    data-reveal
                    style={{ '--d': `${i * 90}ms` } as CSSProperties}
                    className="rounded-[1.75rem] bg-creme/80 p-6 shadow-[0_24px_50px_-36px_rgb(36_21_15/0.5)] ring-1 ring-kakao/6 md:p-7"
                  >
                    <p className="text-[11px] font-semibold tracking-[0.26em] text-mokka uppercase">{g.titel}</p>
                    <dl className="mt-4 grid gap-2.5 text-[15px]">
                      {g.zeilen.map(([was, preis]) => (
                        <div key={was} className="flex items-baseline gap-2">
                          <dt className="text-kakao/75">{was}</dt>
                          <span aria-hidden="true" className="flex-1 border-b border-dotted border-kakao/20" />
                          <dd className="font-semibold tabular-nums">{preis}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div data-reveal className="mt-14 flex flex-wrap items-center gap-4">
          <a href="#termin" className="btn btn-rose">Termin anfragen</a>
          <span className="text-sm text-kakao/65">Unsicher, was du brauchst? Schick uns ein Foto deines Wunschlooks.</span>
        </div>
      </div>
    </section>
  );
}
