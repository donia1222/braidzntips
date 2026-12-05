// Los recorridos del hero. Imágenes generadas con ChatGPT (originales en imagenes/hero, ver PROMPTS.md), preparadas
// con scripts/escenas.mjs. La web usa "b"; "a" es la versión anterior, guardada por si se quiere volver.
//
// Coordenadas en fracciones de la imagen 16:9: `x` del ancho, `y` del alto. `portal` es la abertura por la que se
// entra a la escena siguiente; `llegada` es el punto de la escena siguiente que queda dentro de ese portal, y `zoom`
// cuánto se acerca la cámara en el tramo.

export type Punto = { x: number; y: number };

export type Escena = {
  id: string;
  src: string;
  alt: string;
  lugar: string;
  /** Punto (fracción del ancho) que queda centrado en pantallas estrechas, donde la imagen se recorta a los lados. */
  foco?: number;
};

export type Tramo = {
  portal: Punto;
  llegada: Punto;
  zoom: number;
  /** Forma de la abertura: círculo (el espejito), arco (la ventana) o almendra (la uña, con la punta arriba). */
  forma: 'kreis' | 'bogen' | 'mandel';
  /** Tamaño de la abertura: `w` en fracciones del ancho y `h` del alto (en el círculo, w es el diámetro). */
  w: number;
  h: number;
  /** Giro de la abertura en radianes (una uña que apunta hacia abajo y a un lado). */
  giro?: number;
  /** Giro con el que aparece la escena siguiente dentro de la abertura; se endereza durante el tramo. */
  giroLlegada?: number;
  /** Versión desenfocada de la escena siguiente: se ve así al principio, como un reflejo, y se enfoca al acercarse. */
  unscharf?: string;
  /** Tramo de `t` en el que la escena siguiente aparece dentro de la abertura. Por defecto [0.12, 0.4]. */
  fundido?: [number, number];
};

export type Recorrido = { escenas: Escena[]; tramos: Tramo[] };

const spiegel: Escena = {
  id: 'start',
  src: '/escenas/hero/1-spiegel.webp',
  alt: 'Eine Hand mit langen, nudefarbenen Mandelnägeln hält einen kleinen goldenen Taschenspiegel',
  lugar: 'Der Spiegel',
};
const studio = (id: string, lugar: string): Escena => ({
  id,
  src: '/escenas/hero/2-studio.webp',
  alt: 'Ein helles Beauty-Studio in Creme und Puderrosa mit Samtsesseln, Marmortisch und einem Bogenfenster',
  lugar,
});
const look = (id: string): Escena => ({
  id,
  src: '/escenas/hero/4-glanz.webp',
  alt: 'Eine junge Frau mit langen Knotless Braids mit Goldschmuck im warmen Abendlicht',
  lugar: 'Dein Look',
  foco: 0.62,
});

// Héroe de Herren: 3 imágenes de Roberto (ChatGPT, 03/12/2026) en imagenes/hero/h*.png.
// Recorrido: el espejo de mano (su reflejo) → él mirando a cámara → el macro de las trenzas (final).
const hSpiegel: Escena = {
  id: 'hstart',
  src: '/escenas/hero/h1-portrait.webp',
  alt: 'Junger Mann mit frischen Cornrows betrachtet sich in einem goldenen Handspiegel',
  lugar: 'Der Spiegel',
  foco: 0.52,
};
const hLook: Escena = {
  id: 'hlook',
  src: '/escenas/hero/h3-look.webp',
  alt: 'Junger Mann mit fertigen Cornrows, selbstbewusster Blick, im warmen Licht des Studios',
  lugar: 'Dein Look',
  foco: 0.47,
};
const hLinien: Escena = {
  id: 'hdetail',
  src: '/escenas/hero/h2-detail.webp',
  alt: 'Nahaufnahme von Cornrows: saubere, parallele Linien, Strähne für Strähne geflochten',
  lugar: 'Die Linien',
  foco: 0.5,
};

export const recorridos: Record<'a' | 'b' | 'h', Recorrido> = {
  // Espejito → estudio → uña → la clienta terminada.
  a: {
    escenas: [
      spiegel,
      studio('studio', 'Das Studio'),
      { id: 'detail', src: '/escenas/hero/3-nagel.webp', alt: 'Makroaufnahme eines langen Mandelnagels in Perlmutt-Chrome', lugar: 'Das Detail' },
      look('look'),
    ],
    tramos: [
      // Por el cristal del espejito: dentro se ve el estudio.
      { portal: { x: 0.4939, y: 0.3093 }, llegada: { x: 0.5, y: 0.42 }, zoom: 5, forma: 'kreis', w: 0.1833, h: 0.33 },
      // Por la ventana en arco del fondo del estudio: dentro, la uña de cerca.
      { portal: { x: 0.5, y: 0.284 }, llegada: { x: 0.4961, y: 0.42 }, zoom: 4, forma: 'bogen', w: 0.16, h: 0.42 },
      // A través de la uña: dentro aparece su mano con las uñas terminadas, sobre las trenzas.
      { portal: { x: 0.4961, y: 0.405 }, llegada: { x: 0.49, y: 0.56 }, zoom: 3.2, forma: 'mandel', w: 0.159, h: 0.66 },
    ],
  },
  // 01/12/2026, imágenes reales de Joana: espejo (chica reflejada) → la chica con trenzas → el macro de uñas (final).
  b: {
    escenas: [
      spiegel,
      look('look'),
      { id: 'detail', src: '/escenas/hero/3-nagel.webp', alt: 'Makroaufnahme langer Nägel mit buntem, tropischem Nail Art', lugar: 'Die Nägel' },
    ],
    tramos: [
      // En el cristal del espejo se ve la chica, desenfocada como un reflejo; al acercarse se enfoca.
      {
        portal: { x: 0.46, y: 0.333 },
        llegada: { x: 0.55, y: 0.42 },
        zoom: 5,
        forma: 'kreis',
        w: 0.229,
        h: 0.407,
        unscharf: '/escenas/hero/4-glanz-unscharf.webp',
        // Visible desde el principio (también va pintado en la imagen del espejo, ver scripts/escenas.mjs).
        fundido: [-1, 0],
      },
      // Por una de sus uñas (mano en la barbilla) se entra al macro de uñas.
      {
        portal: { x: 0.64, y: 0.46 },
        llegada: { x: 0.5, y: 0.45 },
        zoom: 8,
        forma: 'mandel',
        w: 0.03,
        h: 0.12,
        giro: 0.3,
        giroLlegada: 0.3,
      },
    ],
  },
  // Herren (re-medido el 05/12/2026 sobre las imágenes nuevas: chico de piel clara, a petición de Joana).
  h: {
    escenas: [hSpiegel, hLook, hLinien],
    tramos: [
      // Por el cristal ovalado del espejo de mano: su reflejo se convierte en él mirando a cámara.
      { portal: { x: 0.522, y: 0.31 }, llegada: { x: 0.48, y: 0.32 }, zoom: 5, forma: 'kreis', w: 0.225, h: 0.46 },
      // Por una de las trenzas de la frente (almendra tumbada a lo largo de la trenza, que sube ~6° hacia la derecha):
      // dentro, el macro de las líneas (allí la trenza sube ~17°; giroLlegada la endereza).
      {
        portal: { x: 0.367, y: 0.115 },
        llegada: { x: 0.5, y: 0.348 },
        zoom: 8,
        forma: 'mandel',
        w: 0.03,
        h: 0.12,
        giro: 1.46,
        giroLlegada: 0.19,
      },
    ],
  },
};
