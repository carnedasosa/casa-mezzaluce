import { site } from '../config/site.js';
import { t, getLang } from '../core/i18n.js';
import { formatDate, nightsBetween } from '../utils/dates.js';

export const nightsLabel = (nights) => (nights === 1 ? t('book.night') : t('book.nights', { n: nights }));
export const guestsLabel = (guests) => (guests === 1 ? t('book.guest') : t('book.guestsCount', { n: guests }));

/** Chiave dell'errore da mostrare, oppure null se la richiesta è valida. */
export function validateRequest({ checkin, checkout, guests }, today) {
  if (!checkin || !checkout) return 'book.errorMissing';
  if (checkin < today) return 'book.errorPast';
  if (!nightsBetween(checkin, checkout)) return 'book.errorDates';
  if (guests < 1 || guests > site.capacity.guests) return 'book.errorGuests';
  return null;
}

/**
 * Testo della richiesta. Nella demo viene solo mostrato a chi l'ha scritta:
 * nessuna parte del sito lo invia o lo salva.
 */
export function composeMessage({ checkin, checkout, guests, name = '', message = '' }) {
  const lang = getLang();
  const lines = [
    t('book.template', {
      house: site.name,
      from: formatDate(checkin, lang),
      to: formatDate(checkout, lang),
      nights: nightsLabel(nightsBetween(checkin, checkout)),
      guests: guestsLabel(Number(guests)),
    }),
    name.trim() && t('book.templateName', { name: name.trim() }),
    message.trim(),
  ];
  return lines.filter(Boolean).join('\n');
}
