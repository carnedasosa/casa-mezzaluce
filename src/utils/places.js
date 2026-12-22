import { site } from '../config/site.js';
import { places } from '../data/places.js';
import { walkMinutes } from './geo.js';

/** Minuti a piedi dal centro della zona a un luogo di data/places.js. */
export const minutesTo = (id) => walkMinutes(site.zone, places.find((place) => place.id === id));

/** Luoghi con i minuti a piedi, dal più vicino. */
export const placesByDistance = () =>
  places.map((place) => ({ ...place, minutes: walkMinutes(site.zone, place) })).sort((a, b) => a.minutes - b.minutes);
