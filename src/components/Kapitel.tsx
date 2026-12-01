type Foto = { src: string; alt: string };
type Kap = {
  id: string;
  eyebrow: string;
  titel: string;
  text: string;
  punkte: string[];
  feature: string;
  featureAlt: string;
  strip: Foto[];
  preis: string;
};

// Capítulo de pelo (Damen / Herren). `invert` espeja las columnas; `dunkel` lo pone en marrón oscuro (Herren).
export default function Kapitel({ data, invert = false, dunkel = false }: { data: Kap; invert?: boolean; dunkel?: boolean }) {
  const bg = dunkel ? 'bg-kakao text-creme' : 'bg-blush text-kakao';
  const sub = dunkel ? 'text-creme/70' : 'text-kakao/70';
  const linie = dunkel ? 'bg-creme/15' : 'bg-kakao/10';

  return (
    <section id={data.id} className={`relative overflow-hidden ${bg}`}>
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          {/* Foto principal con velo que se retira al revelar */}
          <div className={invert ? 'md:order-2' : ''}>
            <div data-reveal className="velo-reveal relative overflow-hidden rounded-[2.5rem] shadow-[0_40px_80px_-40px_rgb(36_21_15/0.6)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={data.feature} alt={data.featureAlt} loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover" />
            </div>
          </div>

          {/* Texto */}
          <div data-reveal className={invert ? 'md:order-1' : ''}>
            <p className="text-[11px] font-semibold tracking-[0.3em] text-rose uppercase">{data.eyebrow}</p>
            <h2 className="mt-4 text-[clamp(2.1rem,5.5vw,3.5rem)] leading-[0.98] whitespace-pre-line">{data.titel}</h2>
            <p className={`mt-5 max-w-md text-base leading-relaxed ${sub}`}>{data.text}</p>

            <ul className="mt-7 grid gap-3">
              {data.punkte.map((p) => (
                <li key={p} className="flex items-center gap-3 text-sm font-medium md:text-base">
                  <svg viewBox="0 0 24 24" className="size-5 shrink-0 text-gold" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12.5 10 17.5 19.5 7" />
                  </svg>
                  {p}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#termin" className="btn btn-rose">Termin anfragen</a>
              <span className={`text-sm font-semibold ${sub}`}>{data.preis}</span>
            </div>
          </div>
        </div>

        {/* Tira de más trabajos */}
        <div data-reveal className="mt-12 md:mt-16">
          <div className={`mb-5 h-px w-full ${linie}`} />
          <div className="grid grid-cols-3 gap-3 md:gap-5">
            {data.strip.map((f) => (
              <figure key={f.src} className="group relative aspect-[4/5] overflow-hidden rounded-2xl shadow-[0_20px_44px_-30px_rgb(36_21_15/0.6)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={f.src} alt={f.alt} loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]" />
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
