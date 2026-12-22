/**
 * Pianta della casa inventata, usata dalla sezione dei posti letto.
 * Le misure di `area` sono in unità del viewBox SVG (600 × 330).
 */
export const sleepingZones = [
  { id: 'bedroom', area: { x: 380, y: 20, w: 200, h: 140 }, beds: [{ id: 'double', guests: 2 }] },
  {
    id: 'twin',
    area: { x: 380, y: 170, w: 200, h: 140 },
    beds: [
      { id: 'single', guests: 1 },
      { id: 'single', guests: 1 },
    ],
  },
];

/** Zone senza letti, disegnate per completezza. */
export const otherZones = [
  { id: 'living', area: { x: 20, y: 20, w: 190, h: 290 } },
  { id: 'kitchen', area: { x: 220, y: 20, w: 150, h: 140 } },
  { id: 'bath', area: { x: 220, y: 170, w: 150, h: 140 } },
];
