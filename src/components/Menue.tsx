'use client';

import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';

export type Andere = { href: string; label: string; text: string; foto: string };

// Menú de la cabecera: una píldora «Menü» que abre un panel a pantalla completa (oscuro, con desenfoque) con las
// secciones en grande, el botón de Termin y una tarjeta para cambiar a la otra página (Für Ihn / Für Sie).
// `data-lenis-prevent` evita que la rueda o el dedo muevan la página de detrás mientras está abierto.
export default function Menue({ items, andere }: { items: [string, string][]; andere: Andere }) {
  const [offen, setOffen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOffen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = offen ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [offen]);

  const zu = () => setOffen(false);
  // Cada elemento entra con un pequeño retraso escalonado al abrir.
  const paso = (i: number) => ({ transitionDelay: offen ? `${140 + i * 60}ms` : '0ms' }) as CSSProperties;
  const entra = offen ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0';

  return (
    <>
      <button
        type="button"
        onClick={() => setOffen((o) => !o)}
        aria-expanded={offen}
        aria-controls="menue"
        aria-label={offen ? 'Menü schliessen' : 'Menü öffnen'}
        className="kopf-pille pointer-events-auto relative z-20 flex items-center gap-3 text-sm font-semibold"
      >
        <span className="hidden sm:inline">{offen ? 'Schliessen' : 'Menü'}</span>
        <span aria-hidden="true" className="relative block h-3 w-5">
          <span
            className={`absolute left-0 block h-[1.5px] w-5 rounded-full bg-current transition-all duration-500 ease-out ${
              offen ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-0'
            }`}
          />
          <span
            className={`absolute left-0 block h-[1.5px] rounded-full bg-rose transition-all duration-500 ease-out ${
              offen ? 'top-1/2 w-5 -translate-y-1/2 -rotate-45 bg-current' : 'top-full w-3.5 -translate-y-full'
            }`}
          />
        </span>
      </button>

      <div
        id="menue"
        data-lenis-prevent
        aria-hidden={!offen}
        className={`pointer-events-auto fixed inset-0 z-10 touch-pan-y overflow-x-hidden overflow-y-auto overscroll-contain bg-kakao/95 text-creme backdrop-blur-xl transition-[opacity,visibility] duration-500 ease-out ${
          offen ? 'visible opacity-100' : 'pointer-events-none invisible opacity-0'
        }`}
      >
        {/* Franja fija arriba: al hacer scroll dentro del menú, el texto se funde antes de pasar bajo la marca y la ✕. */}
        <div aria-hidden="true" className="pointer-events-none sticky top-0 z-[5] -mb-28 h-28 bg-linear-to-b from-kakao via-kakao/85 to-transparent md:h-32" />

        {/* Brillo cálido, dentro de una capa que lo recorta: si sobresale, el panel se podía arrastrar de lado. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-32 -right-24 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(closest-side,rgb(230_122_95/0.22),transparent)]" />
        </div>

        <div className="relative mx-auto grid min-h-full max-w-6xl gap-12 px-6 pt-28 pb-10 md:grid-cols-[1.25fr_1fr] md:items-center md:gap-16 md:px-10 md:pt-32">
          {/* Secciones */}
          <nav aria-label="Seiten-Navigation">
            <ol className="flex flex-col gap-1 md:gap-2">
              {items.map(([text, href], i) => (
                <li key={href} style={paso(i)} className={`transition-all duration-700 ease-out ${entra}`}>
                  <a href={href} onClick={zu} tabIndex={offen ? 0 : -1} className="group flex items-baseline gap-4 py-1.5 md:gap-6">
                    <span className="w-7 text-xs font-semibold tracking-[0.2em] text-rose tabular-nums md:text-sm">0{i + 1}</span>
                    <span className="font-display text-[clamp(2.5rem,9vw,4.75rem)] leading-[1.02] transition-[color,transform] duration-500 group-hover:translate-x-2 group-hover:text-rose group-hover:italic">
                      {text}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {/* Cambio de página arriba, Termin abajo */}
          <div className="flex flex-col gap-5">
            <a
              href={andere.href}
              tabIndex={offen ? 0 : -1}
              style={paso(items.length)}
              className={`group flex items-center gap-4 rounded-[2rem] bg-creme/[0.06] p-3 pr-6 ring-1 ring-creme/12 transition-all duration-700 ease-out hover:bg-creme/[0.1] ${entra}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={andere.foto} alt="" className="size-20 shrink-0 rounded-[1.4rem] object-cover md:size-24" />
              <span className="flex-1">
                <span className="block text-[10px] font-semibold tracking-[0.28em] text-creme/55 uppercase">Wechseln</span>
                <span className="mt-1 block font-display text-3xl leading-none">{andere.label}</span>
                <span className="mt-1.5 block text-sm text-creme/65">{andere.text}</span>
              </span>
              <svg viewBox="0 0 24 24" className="size-5 shrink-0 text-rose transition-transform duration-500 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>

            <div style={paso(items.length + 1)} className={`rounded-[2rem] bg-creme/[0.06] p-6 ring-1 ring-creme/12 transition-all duration-700 ease-out md:p-7 ${entra}`}>
              <p className="font-display text-3xl italic">Termin buchen</p>
              <p className="mt-1.5 text-sm text-creme/65">Freie Zeit online wählen – oder schreib uns.</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  tabIndex={offen ? 0 : -1}
                  className="btn btn-rose"
                  onClick={() => {
                    zu();
                    window.dispatchEvent(new Event('bt-buchen'));
                  }}
                >
                  Online buchen
                </button>
                <a href="https://wa.me/41787001755" target="_blank" rel="noopener" tabIndex={offen ? 0 : -1} className="btn btn-glas">
                  WhatsApp
                </a>
              </div>
            </div>

            <p style={paso(items.length + 2)} className={`px-2 text-xs text-creme/50 transition-all duration-700 ease-out ${entra}`}>
              Floraweg 9 · 9490 Vaduz ·{' '}
              <a href="https://instagram.com/braidzntips" target="_blank" rel="noopener" tabIndex={offen ? 0 : -1} className="hover:text-rose">
                @braidzntips
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
