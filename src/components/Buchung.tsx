'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';

// Reserva online, a pantalla completa. Los datos vienen de la API en Hostpoint (los datos nunca en Vercel):
// servicios y huecos libres de lo público, y la reserva queda hecha al momento y bloquea esa hora (Joana trabaja sola).
// Se abre con cualquier botón que lance el evento «bt-buchen» (window.dispatchEvent(new Event('bt-buchen'))).
const API = process.env.NEXT_PUBLIC_BT_API || 'https://web.lweb.ch/braidzntips-termine/api';

type Leistung = { id: string; kat: string; name: string; dauer: number; preis: number; ab: boolean };
type Frei = { frei: Record<string, string[]>; status: Record<string, string> };

const pad = (n: number) => String(n).padStart(2, '0');
const iso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = (s: string) => {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
};
const dauerText = (m: number) => {
  const h = Math.floor(m / 60);
  const r = m % 60;
  return h ? (r ? `${h} Std. ${r} Min.` : `${h} Std.`) : `${r} Min.`;
};
const preisText = (l: Leistung) => (l.preis ? `${l.ab ? 'ab ' : ''}CHF ${l.preis}.–` : 'nach Absprache');
const datumLang = (s: string) => parse(s).toLocaleDateString('de-CH', { weekday: 'long', day: 'numeric', month: 'long' });
const MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];

async function holen<T>(pfad: string, daten?: unknown): Promise<T> {
  const r = await fetch(API + pfad, daten === undefined ? { cache: 'no-store' } : {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'X-BT': '1' }, body: JSON.stringify(daten),
  });
  let j: (T & { success?: boolean; error?: string }) | null = null;
  try { j = await r.json(); } catch { /* vacío */ }
  if (!r.ok || !j || j.success === false) throw new Error(j?.error || 'Verbindung fehlgeschlagen. Bitte später nochmals oder per WhatsApp.');
  return j;
}

const SCHRITTE = ['Leistung', 'Datum & Zeit', 'Angaben', 'Fertig'];

export default function Buchung({ seite }: { seite: 'damen' | 'herren' }) {
  const [offen, setOffen] = useState(false);
  const [schritt, setSchritt] = useState(0);
  const [leistungen, setLeistungen] = useState<Leistung[] | null>(null);
  const [kats, setKats] = useState<string[]>([]);
  const [kat, setKat] = useState('');
  const [fehler, setFehler] = useState('');
  const [wahl, setWahl] = useState<Leistung | null>(null);
  const [frei, setFrei] = useState<Frei | null>(null);
  const [monat, setMonat] = useState(() => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), 1); });
  const [tag, setTag] = useState('');
  const [zeit, setZeit] = useState('');
  const [form, setForm] = useState({ vorname: '', nachname: '', tel: '', email: '', notiz: '', web: '' });
  const [sendet, setSendet] = useState(false);
  const [ref, setRef] = useState('');

  const zu = useCallback(() => setOffen(false), []);

  // Abrir desde cualquier botón de la página
  useEffect(() => {
    const auf = () => { setOffen(true); setSchritt(0); setWahl(null); setTag(''); setZeit(''); setRef(''); setFehler(''); };
    window.addEventListener('bt-buchen', auf);
    return () => window.removeEventListener('bt-buchen', auf);
  }, []);

  // Bloquear el scroll de detrás y cerrar con Esc
  useEffect(() => {
    if (!offen) return;
    document.documentElement.style.overflow = 'hidden';
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') zu(); };
    window.addEventListener('keydown', k);
    return () => { document.documentElement.style.overflow = ''; window.removeEventListener('keydown', k); };
  }, [offen, zu]);

  // Servicios de esta página (la primera vez que se abre)
  useEffect(() => {
    if (!offen || leistungen) return;
    holen<{ leistungen: Leistung[]; kategorien: string[] }>(`/oeffentlich.php?seite=${seite}`)
      .then((j) => { setLeistungen(j.leistungen); const k = j.kategorien.filter((x) => j.leistungen.some((l) => l.kat === x)); setKats(k); setKat(k[0] || ''); })
      .catch((e) => setFehler(e.message));
  }, [offen, leistungen, seite]);

  // Huecos libres del servicio elegido (de hoy a ~9 semanas)
  useEffect(() => {
    if (!wahl) return;
    setFrei(null);
    holen<Frei>(`/oeffentlich.php?frei=${encodeURIComponent(wahl.id)}&von=${iso(new Date())}&tage=62`)
      .then((j) => {
        setFrei(j);
        const erster = Object.keys(j.frei).sort()[0];
        if (erster) { const d = parse(erster); setMonat(new Date(d.getFullYear(), d.getMonth(), 1)); }
      })
      .catch((e) => setFehler(e.message));
  }, [wahl]);

  const tage = useMemo(() => {
    const erster = (monat.getDay() + 6) % 7; // lunes primero
    const n = new Date(monat.getFullYear(), monat.getMonth() + 1, 0).getDate();
    return [...Array(erster).fill(null), ...Array.from({ length: n }, (_, i) => iso(new Date(monat.getFullYear(), monat.getMonth(), i + 1)))];
  }, [monat]);

  const heuteMonat = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  const letzterTag = frei ? Object.keys(frei.status).sort().pop() : undefined;
  const maxMonat = letzterTag ? new Date(parse(letzterTag).getFullYear(), parse(letzterTag).getMonth(), 1) : heuteMonat;

  const absenden = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wahl || !tag || !zeit) return;
    setFehler(''); setSendet(true);
    try {
      const j = await holen<{ ref: string }>('/buchen.php', { leistung: wahl.id, datum: tag, start: zeit, ...form });
      setRef(j.ref); setSchritt(3);
    } catch (x) {
      setFehler((x as Error).message);
      if (/nicht mehr frei/.test((x as Error).message)) { setZeit(''); setSchritt(1); setWahl({ ...wahl }); }
    } finally { setSendet(false); }
  };

  const icsHref = useMemo(() => {
    if (!wahl || !tag || !zeit) return '#';
    const [h, m] = zeit.split(':').map(Number);
    const ende = h * 60 + m + wahl.dauer;
    const d = tag.replace(/-/g, '');
    const txt = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Braidz n Tips//Termin//DE', 'BEGIN:VEVENT', `UID:${ref || d}@braidzntips.li`,
      `DTSTART:${d}T${zeit.replace(':', '')}00`, `DTEND:${d}T${pad(Math.floor(ende / 60))}${pad(ende % 60)}00`,
      `SUMMARY:${wahl.name} · Braidz'n Tips`, 'LOCATION:Floraweg 9\\, 9490 Vaduz', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    return 'data:text/calendar;charset=utf-8,' + encodeURIComponent(txt);
  }, [wahl, tag, zeit, ref]);

  if (!offen) return null;

  const feld = 'w-full rounded-2xl border border-kakao/12 bg-white px-4 py-3 text-base text-kakao outline-none transition focus:border-rose focus:ring-2 focus:ring-rose/25';

  return (
    <div role="dialog" aria-modal="true" aria-label="Termin online buchen" data-lenis-prevent
      className="fixed inset-0 z-[60] flex flex-col overflow-y-auto overscroll-contain bg-creme text-kakao">
      {/* Cabecera: atrás, pasos y cerrar */}
      <div className="sticky top-0 z-10 border-b border-kakao/8 bg-creme/95 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-5 py-4 md:px-8">
          <button type="button" onClick={() => (schritt > 0 && schritt < 3 ? setSchritt(schritt - 1) : zu())}
            className="rounded-full px-3 py-2 text-sm font-semibold text-mokka hover:bg-kakao/5">
            {schritt > 0 && schritt < 3 ? '← Zurück' : '← Zur Website'}
          </button>
          <ol className="mx-auto hidden gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase sm:flex">
            {SCHRITTE.map((s, i) => (
              <li key={s} className={i === schritt ? 'text-rose' : i < schritt ? 'text-kakao/60' : 'text-kakao/30'}>{i + 1}. {s}</li>
            ))}
          </ol>
          <span className="mx-auto text-xs font-semibold text-kakao/50 sm:hidden">Schritt {schritt + 1} von 4</span>
          <button type="button" onClick={zu} aria-label="Schliessen" className="grid size-10 place-items-center rounded-full bg-kakao/5 hover:bg-kakao/10">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>
      </div>

      <div className="mx-auto w-full max-w-3xl flex-1 px-5 pt-8 pb-16 md:px-8 md:pt-12">
        {fehler && <p role="alert" className="mb-6 rounded-2xl bg-rose/12 px-4 py-3 text-sm font-semibold text-[#a6432d]">{fehler}</p>}

        {schritt === 0 && (
          <section>
            <p className="text-[11px] font-semibold tracking-[0.32em] text-rose uppercase">Online-Termin</p>
            <h2 className="mt-2 font-display text-4xl leading-tight md:text-5xl">Was darf es <em>sein?</em></h2>
            {!leistungen && !fehler && <p className="mt-10 text-kakao/50">Wird geladen…</p>}
            {leistungen && (
              <>
                <div className="mt-8 flex flex-wrap gap-2">
                  {kats.map((k) => (
                    <button key={k} type="button" onClick={() => setKat(k)}
                      className={`rounded-full px-4 py-2 text-sm font-semibold transition ${k === kat ? 'bg-kakao text-creme' : 'bg-white text-kakao ring-1 ring-kakao/10 hover:ring-kakao/25'}`}>{k}</button>
                  ))}
                </div>
                <ul className="mt-6 grid gap-3">
                  {leistungen.filter((l) => l.kat === kat).map((l) => (
                    <li key={l.id}>
                      <button type="button" onClick={() => { setWahl(l); setTag(''); setZeit(''); setFehler(''); setSchritt(1); }}
                        className="group flex w-full items-center gap-4 rounded-3xl bg-white px-5 py-4 text-left ring-1 ring-kakao/8 transition hover:ring-rose/60">
                        <span className="flex-1">
                          <b className="block text-lg font-semibold">{l.kat === 'Kids' ? `Kids · ${l.name}` : l.name}</b>
                          <span className="text-sm text-kakao/55">ca. {dauerText(l.dauer)}</span>
                        </span>
                        <span className="font-display text-xl">{preisText(l)}</span>
                        <svg viewBox="0 0 24 24" className="size-5 text-rose transition group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                      </button>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm text-kakao/55">Extras wie zusätzliche Zöpfe, Extra-Länge oder Nail Art besprechen wir vor Ort.</p>
              </>
            )}
          </section>
        )}

        {schritt === 1 && wahl && (
          <section>
            <p className="text-[11px] font-semibold tracking-[0.32em] text-rose uppercase">{wahl.kat === 'Kids' ? `Kids · ${wahl.name}` : wahl.name} · ca. {dauerText(wahl.dauer)}</p>
            <h2 className="mt-2 font-display text-4xl leading-tight md:text-5xl">Wann passt <em>es dir?</em></h2>
            <div className="mt-8 rounded-[2rem] bg-white p-4 ring-1 ring-kakao/8 md:p-6">
              <div className="flex items-center justify-between">
                <button type="button" disabled={monat <= heuteMonat} onClick={() => setMonat(new Date(monat.getFullYear(), monat.getMonth() - 1, 1))}
                  className="grid size-10 place-items-center rounded-full hover:bg-kakao/5 disabled:opacity-25" aria-label="Vorheriger Monat">‹</button>
                <b className="font-display text-2xl">{MONATE[monat.getMonth()]} {monat.getFullYear()}</b>
                <button type="button" disabled={monat >= maxMonat} onClick={() => setMonat(new Date(monat.getFullYear(), monat.getMonth() + 1, 1))}
                  className="grid size-10 place-items-center rounded-full hover:bg-kakao/5 disabled:opacity-25" aria-label="Nächster Monat">›</button>
              </div>
              <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[11px] font-semibold tracking-wider text-kakao/45 uppercase">
                {['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map((t) => <span key={t}>{t}</span>)}
              </div>
              <div className="mt-2 grid grid-cols-7 gap-1">
                {tage.map((ds, i) => {
                  if (!ds) return <span key={`l${i}`} />;
                  const ok = !!frei?.frei[ds];
                  const s = frei?.status[ds];
                  return (
                    <button key={ds} type="button" disabled={!ok} onClick={() => { setTag(ds); setZeit(''); }}
                      title={s === 'voll' ? 'Ausgebucht' : s === 'gesperrt' ? 'Nicht verfügbar' : s === 'zu' ? 'Geschlossen' : undefined}
                      className={`aspect-square rounded-2xl text-sm font-semibold transition md:text-base ${ds === tag ? 'bg-rose text-white' : ok ? 'bg-rose/10 text-kakao hover:bg-rose/25' : 'text-kakao/25'} ${s === 'voll' ? 'line-through' : ''}`}>
                      {parse(ds).getDate()}
                    </button>
                  );
                })}
              </div>
              {!frei && !fehler && <p className="mt-4 text-center text-sm text-kakao/50">Freie Zeiten werden geladen…</p>}
              {frei && !Object.keys(frei.frei).length && <p className="mt-4 text-center text-sm text-kakao/60">Gerade ist online nichts frei. Schreib uns per WhatsApp – wir finden einen Termin.</p>}
            </div>

            {tag && frei?.frei[tag] && (
              <div className="mt-8">
                <p className="font-display text-2xl">{datumLang(tag)}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {frei.frei[tag].map((z) => (
                    <button key={z} type="button" onClick={() => { setZeit(z); setSchritt(2); }}
                      className={`rounded-full px-4 py-2.5 text-sm font-semibold tabular-nums ring-1 transition ${z === zeit ? 'bg-kakao text-creme ring-kakao' : 'bg-white ring-kakao/12 hover:ring-rose'}`}>{z}</button>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {schritt === 2 && wahl && (
          <section>
            <p className="text-[11px] font-semibold tracking-[0.32em] text-rose uppercase">Fast geschafft</p>
            <h2 className="mt-2 font-display text-4xl leading-tight md:text-5xl">Deine <em>Angaben</em></h2>
            <div className="mt-6 rounded-3xl bg-kakao px-5 py-4 text-creme">
              <b className="block text-lg">{wahl.kat === 'Kids' ? `Kids · ${wahl.name}` : wahl.name}</b>
              <span className="text-sm text-creme/75">{datumLang(tag)} · {zeit} Uhr · ca. {dauerText(wahl.dauer)} · {preisText(wahl)}</span>
            </div>
            <form onSubmit={absenden} className="mt-6 grid gap-3 sm:grid-cols-2">
              <input className={feld} placeholder="Vorname" autoComplete="given-name" required value={form.vorname} onChange={(e) => setForm({ ...form, vorname: e.target.value })} />
              <input className={feld} placeholder="Nachname" autoComplete="family-name" required value={form.nachname} onChange={(e) => setForm({ ...form, nachname: e.target.value })} />
              <input className={feld} placeholder="Handy" type="tel" autoComplete="tel" required value={form.tel} onChange={(e) => setForm({ ...form, tel: e.target.value })} />
              <input className={feld} placeholder="E-Mail" type="email" autoComplete="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              <textarea className={`${feld} sm:col-span-2`} rows={3} placeholder="Wunschlook, Länge, Farbe … (optional)" value={form.notiz} onChange={(e) => setForm({ ...form, notiz: e.target.value })} />
              {/* trampa para robots: invisible para personas */}
              <input tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] size-px opacity-0" value={form.web} onChange={(e) => setForm({ ...form, web: e.target.value })} />
              <p className="text-sm text-kakao/60 sm:col-span-2">Verhindert? Bitte spätestens 24 Stunden vorher per WhatsApp absagen.</p>
              <button type="submit" disabled={sendet} className="btn btn-rose justify-center sm:col-span-2 disabled:opacity-60">
                {sendet ? 'Wird gebucht…' : 'Termin verbindlich buchen'}
              </button>
            </form>
          </section>
        )}

        {schritt === 3 && wahl && (
          <section className="pt-6 text-center">
            <div className="mx-auto grid size-20 place-items-center rounded-full bg-rose text-white">
              <svg viewBox="0 0 24 24" className="size-10" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.2 4.2L19 7" /></svg>
            </div>
            <h2 className="mt-6 font-display text-4xl md:text-5xl">Danke, <em>{form.vorname}!</em></h2>
            <p className="mt-3 text-lg">Dein Termin ist reserviert.</p>
            <div className="mx-auto mt-6 max-w-md rounded-3xl bg-white px-6 py-5 text-left ring-1 ring-kakao/8">
              <b className="block text-lg">{wahl.kat === 'Kids' ? `Kids · ${wahl.name}` : wahl.name}</b>
              <span className="block text-kakao/70">{datumLang(tag)} · {zeit} Uhr</span>
              <span className="block text-sm text-kakao/55">Floraweg 9, 9490 Vaduz · Buchungsnummer {ref}</span>
            </div>
            <p className="mx-auto mt-5 max-w-md text-sm text-kakao/60">Die Bestätigung kommt per E-Mail. Hast du ein Foto von deinem Wunschlook? Schick es mir gerne per WhatsApp.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a href={icsHref} download="Termin-Braidzn-Tips.ics" className="btn !bg-white !text-kakao ring-1 ring-kakao/15">In den Kalender</a>
              <a href="https://wa.me/41787001755" target="_blank" rel="noopener" className="btn btn-rose">Foto per WhatsApp</a>
            </div>
            <button type="button" onClick={zu} className="mt-8 text-sm font-semibold text-mokka underline underline-offset-4">Zurück zur Website</button>
          </section>
        )}
      </div>
    </div>
  );
}
