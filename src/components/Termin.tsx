import type { CSSProperties } from 'react';
import BuchenKnopf from './BuchenKnopf';

// "Termin": tres pasos unidos por una trenza de tres mechones que se trenza con el scroll y enciende cada paso al
// llegar. Al lado, la tarjeta de contacto con horarios y precios.

const LARGO = 1000;
// Cada mechón es una onda desfasada un tercio de vuelta respecto a los otros dos: juntos parecen una trenza.
const mechon = (j: number) => {
  let d = '';
  for (let y = 0; y <= LARGO; y += 5) {
    const x = 30 + 17 * Math.sin((y / 110) * Math.PI * 2 + (j * Math.PI * 2) / 3);
    d += `${y ? 'L' : 'M'}${x.toFixed(1)} ${y}`;
  }
  return d;
};
const mechones = [0, 1, 2].map(mechon);

const schritte = [
  { titel: 'Termin buchen', text: 'Online eine freie Zeit wählen – oder per WhatsApp schreiben, gern mit einem Foto deines Wunschlooks.' },
  { titel: 'Wir beraten dich', text: 'Länge, Form und Farbe: Wir planen alles gemeinsam, ehrlich und ohne Stress.' },
  { titel: 'Zurücklehnen & geniessen', text: 'Kaffee, Musik, Wohlfühlen. Du gehst mit einem Look, der bleibt.' },
];

const zeiten = [
  ['Di – Fr', '09:00 – 19:00'],
  ['Samstag', '09:00 – 16:00'],
  ['So & Mo', 'nach Vereinbarung'],
];

const Icono = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

// `preise`: resumen corto de la página (Damen o Herren); la lista completa está en la sección #preise.
export default function Termin({ preise }: { preise: [string, string][] }) {
  return (
    <section id="termin" data-termin aria-labelledby="termin-titel" className="relative bg-kakao px-6 py-28 text-creme md:px-16 md:py-40">
      <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-[1.1fr_1fr] md:gap-20">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.32em] text-rose uppercase" data-reveal>
            Termin
          </p>
          <h2 id="termin-titel" className="mt-3 text-4xl leading-[0.95] md:text-6xl" data-reveal style={{ '--d': '80ms' } as CSSProperties}>
            In drei Schritten zu <em>deinem Look</em>
          </h2>

          <div data-zopf-bereich className="relative mt-14 pl-20 md:pl-24">
            <svg viewBox={`0 0 60 ${LARGO}`} preserveAspectRatio="none" className="absolute top-0 left-0 h-full w-12 md:w-14" aria-hidden="true">
              {mechones.map((d, j) => (
                <path key={j} d={d} fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              ))}
              {mechones.map((d, j) => (
                <path
                  key={`z${j}`}
                  data-zopf
                  d={d}
                  pathLength={1}
                  fill="none"
                  stroke={['#e7a9a0', '#d8b27c', '#f2ddd6'][j]}
                  strokeWidth="5"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  style={{ strokeDasharray: 1, strokeDashoffset: 1 }}
                />
              ))}
            </svg>
            <ol className="flex flex-col gap-16 md:gap-24">
              {schritte.map((s, i) => (
                <li key={s.titel} data-schritt className="schritt">
                  <p className="font-display text-6xl leading-none text-rose italic md:text-7xl">0{i + 1}</p>
                  <h3 className="mt-3 text-2xl md:text-3xl">{s.titel}</h3>
                  <p className="mt-2 max-w-sm text-base text-creme/70">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <aside className="md:sticky md:top-28 md:self-start" data-reveal>
          <div className="rounded-[2rem] bg-creme/[0.06] p-7 ring-1 ring-creme/12 md:p-9">
            <p className="font-display text-3xl italic">Termin buchen</p>
            <p className="mt-2 text-sm text-creme/65">Freie Zeit wählen – sofort reserviert.</p>
            <div className="mt-6 grid gap-3">
              <BuchenKnopf className="btn btn-rose justify-center">
                <Icono d="M7 3v3M17 3v3M4 8h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z M9 14l2 2 4-4" />
                Online buchen
              </BuchenKnopf>
              <a href="https://wa.me/41787001755" target="_blank" rel="noopener" className="btn btn-glas justify-center">
                <Icono d="M3 21l1.7-4.6A8.5 8.5 0 1 1 8 19.6L3 21Z M9 9.5c0 3 2.5 5.5 5.5 5.5" />
                WhatsApp schreiben
              </a>
              <a href="https://instagram.com/braidzntips" target="_blank" rel="noopener" className="btn btn-glas justify-center">
                <Icono d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Z M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z M17.5 6.5h.01" />
                @braidzntips
              </a>
              <a href="https://www.facebook.com/share/1CPj7kUiJ4/" target="_blank" rel="noopener" className="btn btn-glas justify-center">
                <Icono d="M15.5 3.5H13a3.5 3.5 0 0 0-3.5 3.5v2.5H7v3h2.5v8h3v-8h2.3l.7-3h-3V7.5a1 1 0 0 1 1-1h2z" />
                Facebook
              </a>
            </div>

            <div className="mt-5 grid gap-2.5 text-sm">
              <a href="tel:+41787001755" className="inline-flex items-center gap-2.5 text-creme/85 hover:text-creme">
                <span className="text-rose"><Icono d="M6.5 3h3l1.4 4.6-2 1.4a12 12 0 0 0 6 6l1.4-2 4.6 1.4V20a2 2 0 0 1-2 2A16 16 0 0 1 4.5 6a2 2 0 0 1 2-3Z" /></span>
                +41 78 700 17 55
              </a>
              <a href="mailto:info@braidzntips.li" className="inline-flex items-center gap-2.5 text-creme/85 hover:text-creme">
                <span className="text-rose"><Icono d="M3.5 6.5h17v11h-17z M4 7.5l8 5.5 8-5.5" /></span>
                info@braidzntips.li
              </a>
            </div>

            <div className="mt-8 border-t border-creme/12 pt-6">
              <p className="text-[11px] font-semibold tracking-[0.3em] text-rose uppercase">Öffnungszeiten</p>
              <dl className="mt-3 grid gap-1.5 text-sm">
                {zeiten.map(([tag, zeit]) => (
                  <div key={tag} className="flex justify-between gap-4">
                    <dt className="text-creme/65">{tag}</dt>
                    <dd>{zeit}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-6 border-t border-creme/12 pt-6">
              <p className="text-[11px] font-semibold tracking-[0.3em] text-rose uppercase">Standort</p>
              <p className="mt-3 text-sm leading-relaxed text-creme/80">Floraweg 9<br />9490 Vaduz &middot; Liechtenstein</p>
              <a href="https://www.google.com/maps/search/?api=1&query=Floraweg+9+9490+Vaduz" target="_blank" rel="noopener" className="mt-2 inline-block text-sm text-rose hover:text-creme">Auf der Karte ansehen &rarr;</a>
            </div>

            <div className="mt-6 border-t border-creme/12 pt-6">
              <p className="text-[11px] font-semibold tracking-[0.3em] text-rose uppercase">Preise in CHF</p>
              <dl className="mt-3 grid gap-1.5 text-sm">
                {preise.map(([was, preis]) => (
                  <div key={was} className="flex items-baseline gap-2">
                    <dt className="text-creme/65">{was}</dt>
                    <span aria-hidden="true" className="flex-1 border-b border-dotted border-creme/20" />
                    <dd>{preis}</dd>
                  </div>
                ))}
              </dl>
              <a href="#preise" className="mt-3 inline-block text-sm text-rose hover:text-creme">Alle Preise ansehen &rarr;</a>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
