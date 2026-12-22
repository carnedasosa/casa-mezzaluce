import { describe, expect, it } from 'vitest';
import { addDays, formatDate, nightsBetween, toInputDate } from '../src/utils/dates.js';

describe('date', () => {
  it('conta le notti, anche a cavallo del cambio d’ora', () => {
    expect(nightsBetween('2027-03-01', '2027-03-02')).toBe(1);
    expect(nightsBetween('2027-03-27', '2027-03-29')).toBe(2); // ora legale il 28 marzo
    expect(nightsBetween('2027-12-30', '2028-01-02')).toBe(3);
  });

  it('dà 0 se l’intervallo è rovesciato, vuoto o nullo', () => {
    expect(nightsBetween('2027-03-02', '2027-03-01')).toBe(0);
    expect(nightsBetween('2027-03-01', '2027-03-01')).toBe(0);
    expect(nightsBetween('', '2027-03-01')).toBe(0);
  });

  it('aggiunge giorni passando da un mese all’altro', () => {
    expect(addDays('2027-03-27', 3)).toBe('2027-03-30');
    expect(addDays('2028-02-28', 1)).toBe('2028-02-29');
    expect(addDays('2027-12-31', 1)).toBe('2028-01-01');
  });

  it('usa il giorno locale, non quello UTC', () => {
    expect(toInputDate(new Date(2027, 0, 5, 0, 30))).toBe('2027-01-05');
    expect(toInputDate(new Date(2027, 0, 5, 23, 30))).toBe('2027-01-05');
  });

  it('scrive la data nella lingua scelta', () => {
    expect(formatDate('2027-05-04', 'it')).toBe('4 maggio 2027');
    expect(formatDate('2027-05-04', 'en')).toBe('May 4, 2027');
    expect(formatDate('2027-01-01', 'it')).toBe('1° gennaio 2027');
    expect(formatDate('2027-01-11', 'it')).toBe('11 gennaio 2027');
  });
});
