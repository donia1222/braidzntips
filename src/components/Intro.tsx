import type { ReactNode } from 'react';
import { intro as introDefault } from '../data/inhalt';

type IntroData = { eyebrow: string; text: string; marken: string[] };

// Abertura del cuerpo: después del portal, una frase grande que dice lo que hace. Sobrio y editorial.
// `data` y `heading` permiten reusarla en Damen y en Herren con texto propio.
export default function Intro({ data = introDefault, heading }: { data?: IntroData; heading?: ReactNode }) {
  return (
    <section id="intro" className="bg-creme text-kakao">
      <div className="mx-auto max-w-5xl px-6 py-24 text-center md:py-32">
        <p data-reveal className="text-[11px] font-semibold tracking-[0.34em] text-mokka uppercase">
          {data.eyebrow}
        </p>
        <h2 data-reveal className="mx-auto mt-5 max-w-3xl text-[clamp(2.4rem,7vw,4.75rem)] leading-[0.98] whitespace-pre-line">
          {heading ?? (
            <>
              Haare &amp; Nägel, <em>von Hand</em> gemacht.
            </>
          )}
        </h2>
        <p data-reveal className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-kakao/75 md:text-lg">
          {data.text}
        </p>
        <div data-reveal className="mt-9 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
          {data.marken.map((m, i) => (
            <span key={m} className="flex items-center gap-x-5 text-xs font-semibold tracking-[0.22em] text-mokka/80 uppercase">
              {i > 0 && <span aria-hidden="true" className="text-gold">&bull;</span>}
              {m}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
