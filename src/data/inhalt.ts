// Contenido del cuerpo (textos e imágenes). Joana puede ajustar textos y precios.
// Hay dos entradas (intro): una para la página de Damen y otra para la de Herren.
export const intro = {
  eyebrow: "Braidz'n Tips · Triesen",
  titel: 'Haare & Nägel,\nvon Hand gemacht.',
  text: 'Box Braids, Knotless und Zöpfe mit Farbe, dazu Nägel, die auffallen. Jeder Termin ist persönlich geplant – kein Fliessband, keine Vorlage, sondern dein Look.',
  marken: ['Braids', 'Knotless', 'Nail Art', 'Liechtenstein'],
};

export const introHerren = {
  eyebrow: "Braidz'n Tips · Triesen",
  titel: 'Cornrows,\nsauber geflochten.',
  text: 'Cornrows, Barrel Twists und saubere Muster für Jungs und Männer. Jeder Termin ist persönlich geplant – vom einfachen Zopf bis zum ganzen Design.',
  marken: ['Cornrows', 'Barrel Twists', 'Kids', 'Liechtenstein'],
};

export const damen = {
  id: 'damen',
  eyebrow: 'Haare · Damen',
  titel: 'Box Braids &\nfeine Zöpfe',
  text: 'Box Braids, Knotless, Cornrows und Zöpfe mit Farbe oder Perlen. Sauber geflochten, schonend für dein Haar und stundenlang schön – ob dezent oder auffällig.',
  punkte: ['Box & Knotless Braids', 'Cornrows & Muster', 'Farbe, Perlen & Extras'],
  feature: '/fotos/damen/feature.webp',
  featureAlt: 'Lange Box Braids in Karamell, von Joana geflochten',
  strip: [
    { src: '/fotos/damen/1.webp', alt: 'Cornrows mit langen Zöpfen' },
    { src: '/fotos/damen/2.webp', alt: 'Cornrows mit blonden Strähnen' },
    { src: '/fotos/damen/3.webp', alt: 'Box Braids mit Farbe' },
  ],
  preis: 'Box Braids ab CHF 120',
};

export const herren = {
  id: 'herren',
  eyebrow: 'Haare · Herren',
  titel: 'Cornrows &\nklare Linien',
  text: 'Cornrows, Barrel Twists und saubere Muster für Jungs und Männer – vom einfachen Zopf bis zum ganzen Design. Präzise geflochten, entspannt gemacht.',
  punkte: ['Cornrows', 'Barrel Twists', 'Auch für Kids'],
  feature: '/fotos/herren/feature.webp',
  featureAlt: 'Cornrows für Herren, Barber-Style, sauber geflochten',
  strip: [
    { src: '/fotos/herren/1.webp', alt: 'Cornrows von oben' },
    { src: '/fotos/herren/2.webp', alt: 'Feed-in Cornrows mit Farbe' },
    { src: '/fotos/herren/3.webp', alt: 'Cornrow-Muster, enge Linien' },
  ],
  preis: 'Cornrows ab CHF 100',
};

export const naegel = {
  id: 'naegel',
  eyebrow: 'Nägel',
  titel: 'Nail Art,\ndie auffällt',
  text: 'Gel, Acryl und Tips mit Nail Art. Von natürlich-elegant bis 3D-Designs, Chrome und Glitzer – deine Nägel, dein Statement.',
  punkte: ['Gel, Acryl & Tips', 'Nail Art & 3D-Designs', 'Neu-Set & Auffüllen'],
  preis: 'Neuset ab CHF 40',
  fotos: [
    { src: '/fotos/naegel/1.webp', alt: 'French-Maniküre in Mandelform' },
    { src: '/fotos/naegel/2.webp', alt: 'Rote Nägel, elegant' },
    { src: '/fotos/naegel/3.webp', alt: 'Nägel mit 3D-Design' },
    { src: '/fotos/naegel/4.webp', alt: 'Festliche Nägel mit Mustern' },
    { src: '/fotos/naegel/5.webp', alt: 'Nail Art in Rot und Weiss' },
    { src: '/fotos/naegel/6.webp', alt: 'Nägel mit Leopard und Rot' },
    { src: '/fotos/naegel/7.webp', alt: 'Nail Art mit kleinen Figuren' },
    { src: '/fotos/naegel/8.webp', alt: 'Bunte Nägel mit Handmalerei' },
  ],
};

export const ueber = {
  eyebrow: 'Wer ich bin',
  name: 'Joana Alcantara',
  foto: '/fotos/joana.webp',
  text: [
    'Hinter Braidz’n Tips steckt eine Person: ich, Joana. Braids und Nägel sind nicht einfach ein Job, sondern das, was ich liebe.',
    'In meinem Studio in Triesen nehme ich mir Zeit für dich. Wir schauen zusammen, was zu dir passt – und am Ende gehst du mit einem Look raus, der sitzt.',
  ],
};
