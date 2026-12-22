import { describe, expect, it } from 'vitest';
import { distance, walkMinutes } from '../src/utils/geo.js';
import { placesByDistance } from '../src/utils/places.js';

const petruzzelli = { lat: 41.12356, lng: 16.87316 };
const sanNicola = { lat: 41.13027, lng: 16.87019 };

describe('distanze', () => {
  it('calcola i metri in linea d’aria', () => {
    expect(distance(petruzzelli, petruzzelli)).toBe(0);
    // Un grado di latitudine misura circa 111,2 km.
    expect(distance({ lat: 41, lng: 16 }, { lat: 42, lng: 16 })).toBeCloseTo(111195, -1);
    expect(distance(petruzzelli, sanNicola)).toBeCloseTo(distance(sanNicola, petruzzelli), 6);
  });

  it('stima i minuti a piedi, almeno uno', () => {
    expect(walkMinutes(petruzzelli, petruzzelli)).toBe(1);
    // Circa 786 m in linea d’aria × 1,3 a 80 m/min.
    expect(walkMinutes(petruzzelli, sanNicola)).toBe(13);
  });

  it('ordina i luoghi dal più vicino', () => {
    const minutes = placesByDistance().map((p) => p.minutes);
    expect(minutes).toEqual([...minutes].sort((a, b) => a - b));
  });
});
