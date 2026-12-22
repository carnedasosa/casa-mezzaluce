/**
 * L'ora del giorno scelta nella pagina. Decide la foto di apertura
 * e i colori di tutto il sito (vedi styles/tokens.css).
 */
export const moments = ['morning', 'afternoon', 'evening'];

/** Momento corrispondente a un'ora 0–23. */
export function momentFromHour(hour) {
  if (hour >= 6 && hour < 13) return 'morning';
  if (hour >= 13 && hour < 19) return 'afternoon';
  return 'evening';
}

/** Ora attuale a Bari, qualunque sia il fuso di chi guarda. */
export function hourInBari(date = new Date()) {
  const text = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hourCycle: 'h23', timeZone: 'Europe/Rome' }).format(date);
  return Number(text);
}

const listeners = new Set();
let current = momentFromHour(hourInBari());

export const getMoment = () => current;
export const nextMoment = (moment) => moments[(moments.indexOf(moment) + 1) % moments.length];

export function setMoment(moment) {
  if (!moments.includes(moment) || moment === current) return;
  current = moment;
  listeners.forEach((fn) => fn(moment));
}

export function onMomentChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
