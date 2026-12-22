const DAY_MS = 86400000;
const pad = (n) => String(n).padStart(2, '0');

/** Data locale in formato yyyy-mm-dd (valore per <input type="date">). */
export const toInputDate = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

/** Aggiunge giorni a una data yyyy-mm-dd. In UTC, così il cambio d'ora non sposta il giorno. */
export function addDays(value, days) {
  return new Date(Date.parse(value) + days * DAY_MS).toISOString().slice(0, 10);
}

/** Notti tra due stringhe yyyy-mm-dd; 0 se l'intervallo non è valido. */
export function nightsBetween(from, to) {
  const diff = Math.round((Date.parse(to) - Date.parse(from)) / DAY_MS);
  return diff > 0 ? diff : 0;
}

/** "4 maggio 2027", "May 4, 2027". In italiano il primo del mese si scrive 1°, che Intl non fa. */
export function formatDate(value, lang) {
  const text = new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(value));
  return lang === 'it' ? text.replace(/^1 /, '1° ') : text;
}
