// Precios reales de Joana (sus dos hojas, 03/12/2026). Todo en CHF. «Stk.» = número de trenzas.
// Damen: pelo de mujer + uñas + kids. Herren: pelo de hombre + kids.

export type Gruppe = { titel: string; zeilen: [string, string][] };
export type Block = { name: string; gruppen: Gruppe[] };

const kids: Block = {
  name: 'Kids',
  gruppen: [
    { titel: 'Box Braids', zeilen: [['Jumbo', '100.–'], ['Medium', '120.–'], ['Small', '190.–']] },
    { titel: 'Cornrows', zeilen: [['2 Stk.', '40.–'], ['4 Stk.', '50.–'], ['+ 1 Stk.', '10.–']] },
  ],
};

export const preiseDamen: Block[] = [
  {
    name: 'Haare Damen',
    gruppen: [
      { titel: 'Box Braids', zeilen: [['Jumbo', '120.–'], ['Medium', '190.–'], ['Small', '280.–']] },
      { titel: 'Cornrows', zeilen: [['2 Stk.', '80.–'], ['4 Stk.', '120.–'], ['+ 1 Stk.', '50.–']] },
      { titel: 'Ponytail', zeilen: [['1 Stk.', '50.–'], ['Extra Länge', '10.–']] },
    ],
  },
  {
    name: 'Nägel',
    gruppen: [
      { titel: 'Modellage', zeilen: [['Neuset', '40.–'], ['Neuset mit French', '45.–'], ['Auffüllen', '30.–']] },
      { titel: 'Nail Art', zeilen: [['Design pro Nagel', '2.–'], ['3D-Design pro Nagel', '5.–'], ['Stein / Glitzer / Sticker', '1.–']] },
      { titel: 'Extras', zeilen: [['Entfernung Gelmodellage', '10.–'], ['Entfernung Acrylmodellage', '20.–'], ['Extra lange Nägel', '10.–']] },
    ],
  },
  kids,
];

export const preiseHerren: Block[] = [
  {
    name: 'Haare Herren',
    gruppen: [
      { titel: 'Cornrows', zeilen: [['4 Stk.', '100.–'], ['6 Stk.', '150.–'], ['+ 1 Stk.', '50.–']] },
      { titel: 'Barrel Twists', zeilen: [['2 Stk.', '110.–'], ['4 Stk.', '170.–'], ['+ 1 Stk.', '80.–']] },
    ],
  },
  kids,
];

// Resumen corto para la tarjeta de contacto (Termin) de cada página.
export const kurzDamen: [string, string][] = [
  ['Box Braids', 'ab 120'],
  ['Cornrows', 'ab 80'],
  ['Ponytail', 'ab 50'],
  ['Nägel, Neuset', 'ab 40'],
  ['Auffüllen', '30'],
];

export const kurzHerren: [string, string][] = [
  ['Cornrows', 'ab 100'],
  ['Barrel Twists', 'ab 110'],
  ['Kids Cornrows', 'ab 40'],
];
