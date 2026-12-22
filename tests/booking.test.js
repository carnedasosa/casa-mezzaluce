import { beforeEach, describe, expect, it } from 'vitest';
import { setLang } from '../src/core/i18n.js';
import { composeMessage, validateRequest } from '../src/services/booking.js';

const request = { checkin: '2027-05-04', checkout: '2027-05-07', guests: 2, name: '', message: '' };
const today = '2027-05-01';

describe('messaggio della richiesta', () => {
  beforeEach(() => setLang('it'));

  it('contiene date, notti e ospiti', () => {
    expect(composeMessage(request)).toBe('Ciao! Vorrei soggiornare a Casa Mezzaluce dal 4 maggio 2027 al 7 maggio 2027 (3 notti, 2 ospiti).');
  });

  it('aggiunge nome e messaggio solo se ci sono', () => {
    const text = composeMessage({ ...request, name: ' Anna ', message: 'Arrivo alle 18' });
    expect(text.split('\n').slice(1)).toEqual(['Mi chiamo Anna.', 'Arrivo alle 18']);
    expect(composeMessage({ ...request, name: '  ' })).not.toContain('Mi chiamo');
  });

  it('usa il singolare e segue la lingua', () => {
    setLang('en');
    const text = composeMessage({ ...request, checkout: '2027-05-05', guests: 1 });
    expect(text).toContain('(1 night, 1 guest)');
  });
});

describe('controllo della richiesta', () => {
  it('accetta una richiesta valida, anche da oggi', () => {
    expect(validateRequest(request, today)).toBeNull();
    expect(validateRequest({ ...request, checkin: today }, today)).toBeNull();
  });

  it.each([
    [{ checkin: '' }, 'book.errorMissing'],
    [{ checkin: '2027-04-30' }, 'book.errorPast'],
    [{ checkout: '2027-05-04' }, 'book.errorDates'],
    [{ guests: 5 }, 'book.errorGuests'],
    [{ guests: 0 }, 'book.errorGuests'],
  ])('rifiuta %o', (change, error) => {
    expect(validateRequest({ ...request, ...change }, today)).toBe(error);
  });
});
