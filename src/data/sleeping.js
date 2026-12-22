/**
 * Pianta della casa inventata, usata dalla sezione dei posti letto.
 * Le misure di `area` sono in unità del viewBox SVG (720 × 520).
 */
export const sleepingZones = [
  { id: 'bedroom', area: { x: 20, y: 316, w: 350, h: 184 }, beds: [{ id: 'double', guests: 2 }] },
  {
    id: 'twin',
    area: { x: 378, y: 316, w: 322, h: 184 },
    beds: [
      { id: 'single', guests: 1 },
      { id: 'single', guests: 1 },
    ],
  },
];

export const otherZones = [
  { id: 'living', area: { x: 20, y: 50, w: 320, h: 200 } },
  { id: 'kitchen', area: { x: 348, y: 50, w: 200, h: 200 } },
  { id: 'bath', area: { x: 556, y: 50, w: 144, h: 200 } },
  { id: 'hall', area: { x: 20, y: 258, w: 680, h: 50 } },
];
