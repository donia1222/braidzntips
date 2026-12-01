// Banda a todo el ancho: un respiro cinematográfico con textura de trenzas y una frase.
export default function Band() {
  return (
    <section className="relative isolate overflow-hidden text-creme" aria-label="Handarbeit">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/fotos/band.webp" alt="" aria-hidden="true" className="absolute inset-0 -z-20 size-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-kakao/70" />
      <div data-reveal className="mx-auto max-w-4xl px-6 py-28 text-center md:py-40">
        <p className="text-[11px] font-semibold tracking-[0.32em] text-rose uppercase">Handarbeit</p>
        <h2 className="mt-5 text-[clamp(2rem,5.5vw,3.75rem)] leading-[1.05]">
          Von Hand geflochten,
          <br />
          <em>mit Liebe</em> gemacht.
        </h2>
        <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-creme/75 md:text-base">
          Jeder Zopf, jede Linie und jeder Nagel entsteht bei mir persönlich – mit Zeit und Auge fürs Detail.
        </p>
      </div>
    </section>
  );
}
