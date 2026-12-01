import { ueber } from '../data/inhalt';

// "Wer ich bin": la persona detrás del estudio. Retrato + texto personal. El retrato se cambia cuando llegue su foto.
export default function UeberJoana() {
  return (
    <section id="ueber" className="bg-creme text-kakao">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="grid items-center gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
          <div>
            <div data-reveal className="velo-reveal relative overflow-hidden rounded-[2.5rem] shadow-[0_40px_80px_-40px_rgb(36_21_15/0.6)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={ueber.foto} alt={`${ueber.name}, Braidz'n Tips`} loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover" />
            </div>
          </div>

          <div data-reveal>
            <p className="text-[11px] font-semibold tracking-[0.3em] text-rose uppercase">{ueber.eyebrow}</p>
            <h2 className="mt-4 text-[clamp(2.4rem,6vw,4rem)] leading-[0.98]">{ueber.name}</h2>
            <div className="mt-6 grid gap-4 text-base leading-relaxed text-kakao/75 md:text-lg">
              {ueber.text.map((p) => (
                <p key={p.slice(0, 18)}>{p}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#termin" className="btn btn-rose">Termin anfragen</a>
              <a href="https://instagram.com/braidzntips" target="_blank" rel="noopener" className="text-sm font-semibold text-mokka hover:text-kakao">
                @braidzntips
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
