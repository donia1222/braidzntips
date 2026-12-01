'use client';

import { useEffect, useState } from 'react';

// Loader de primera visita (por sesión): foto de Joana en un círculo con un anillo girando, la marca y una barra.
export default function Loader() {
  const [raus, setRaus] = useState(false);
  const [weg, setWeg] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem('bzt-loader')) {
        setWeg(true);
        return;
      }
      sessionStorage.setItem('bzt-loader', '1');
    } catch {
      // sin sessionStorage: se muestra igualmente
    }
    document.documentElement.style.overflow = 'hidden';
    const t1 = setTimeout(() => setRaus(true), 1900);
    const t2 = setTimeout(() => {
      setWeg(true);
      document.documentElement.style.overflow = '';
    }, 2600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      document.documentElement.style.overflow = '';
    };
  }, []);

  if (weg) return null;

  return (
    <div
      className={`fixed inset-0 z-[200] flex flex-col items-center justify-center bg-kakao transition-opacity duration-700 ${raus ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
      aria-hidden="true"
    >
      <div className="relative grid place-items-center">
        <span
          className="ldr-ring absolute size-44 rounded-full md:size-52"
          style={{
            background: 'conic-gradient(from 0deg, transparent, var(--color-rose), transparent 62%)',
            WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 3px))',
            mask: 'radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 3px))',
          }}
        />
        <div className="ldr-foto relative size-36 overflow-hidden rounded-full ring-1 ring-creme/15 md:size-44">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/fotos/joana.webp" alt="" className="size-full object-cover" />
        </div>
      </div>
      <p className="ldr-wort mt-7 font-display text-3xl text-creme md:text-4xl">
        Braidz<em className="text-rose not-italic">&apos;n</em> Tips
      </p>
      <span className="ldr-bar mt-5 block h-0.5 w-28 overflow-hidden rounded-full bg-creme/15">
        <span className="block h-full w-full bg-rose" />
      </span>
    </div>
  );
}
