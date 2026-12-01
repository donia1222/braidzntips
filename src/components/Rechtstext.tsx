import Link from 'next/link';
import type { ReactNode } from 'react';

// Envoltorio sencillo para las páginas legales (Impressum, Datenschutz): sin portal ni animaciones.
export default function Rechtstext({ titel, children }: { titel: string; children: ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col bg-creme text-kakao">
      <header className="mx-auto flex w-full max-w-3xl items-center justify-between px-6 py-6">
        <Link href="/" className="font-display text-xl md:text-2xl">
          Braidz<em className="text-rose not-italic">&apos;n</em> Tips
        </Link>
        <Link href="/" className="text-sm font-semibold text-mokka hover:text-kakao">
          &larr; Zur Startseite
        </Link>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-6 pt-8 pb-20">
        <h1 className="text-[clamp(2rem,5vw,3rem)] leading-tight">{titel}</h1>
        <div className="mt-10 space-y-9 text-[15px] leading-relaxed text-kakao/80 [&_a]:text-mokka [&_a]:underline [&_a:hover]:text-rose [&_h2]:font-display [&_h2]:text-2xl [&_h2]:text-kakao [&_strong]:text-kakao">
          {children}
        </div>
      </main>

      <footer className="border-t border-kakao/10 bg-blush">
        <div className="mx-auto w-full max-w-3xl px-6 py-9 text-sm text-kakao/70">
          <p className="font-semibold text-kakao">Braidz&apos;n Tips &middot; Joana Alcantara</p>
          <p className="mt-1">Poskahalda 3 &middot; 9495 Triesen &middot; Liechtenstein</p>
          <p className="mt-1">
            <a href="tel:+41787001755" className="hover:text-rose">+41 78 700 17 55</a> &middot;{' '}
            <a href="mailto:info@braidzntips.li" className="hover:text-rose">info@braidzntips.li</a>
          </p>
          <div className="mt-4 flex flex-wrap gap-5">
            <Link href="/" className="hover:text-kakao">Startseite</Link>
            <Link href="/impressum" className="hover:text-kakao">Impressum</Link>
            <Link href="/datenschutz" className="hover:text-kakao">Datenschutz</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
