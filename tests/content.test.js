import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import italianTexts from '../src/i18n/it.js';
import en from '../src/i18n/en.js';
import { t } from '../src/core/i18n.js';
import { momentFromHour, moments } from '../src/core/daylight.js';
import { amenityGroups } from '../src/data/amenities.js';
import { faq } from '../src/data/faq.js';
import { gallery, galleryCategories } from '../src/data/gallery.js';
import { imageSizes } from '../src/data/images.js';
import { dayPlan, places } from '../src/data/places.js';
import { rooms } from '../src/data/rooms.js';
import { otherZones, sleepingZones } from '../src/data/sleeping.js';
import { site } from '../src/config/site.js';

/** { 'hero.title': 'testo', … } */
const flatten = (node, prefix = '') =>
  Object.entries(node).flatMap(([key, value]) =>
    typeof value === 'object' ? flatten(value, `${prefix}${key}.`) : [[`${prefix}${key}`, value]],
  );
const variables = (text) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

describe('traduzioni', () => {
  const italian = new Map(flatten(italianTexts));
  const english = new Map(flatten(en));

  it('hanno le stesse chiavi in tutte le lingue', () => {
    expect([...english.keys()].sort()).toEqual([...italian.keys()].sort());
  });

  it('non hanno testi vuoti e usano le stesse variabili', () => {
    italian.forEach((text, key) => {
      expect(text.trim(), key).not.toBe('');
      expect(english.get(key).trim(), key).not.toBe('');
      expect(variables(english.get(key)), key).toEqual(variables(text));
    });
  });

  it('coprono tutti i contenuti in src/data', () => {
    const keys = [
      ...rooms.flatMap((r) => [`rooms.${r.id}.name`, `rooms.${r.id}.text`, ...r.facts.map((f) => `facts.${f}`)]),
      ...amenityGroups.flatMap((g) => [`amenities.groups.${g.id}`, ...g.items.map((i) => `amenities.items.${i.id}`)]),
      ...galleryCategories.map((c) => `gallery.filters.${c}`),
      ...gallery.map((p) => `gallery.photos.${p.src}`),
      ...places.flatMap((p) => [`around.places.${p.id}.name`, `around.places.${p.id}.text`]),
      ...dayPlan.flatMap((d) => [`moments.${d.moment}.name`, ...d.steps.map((s) => `around.day.${s.id}.title`)]),
      ...[...sleepingZones, ...otherZones].map((z) => `sleep.zones.${z.id}`),
      ...faq.flatMap((id) => [`faq.items.${id}.q`, `faq.items.${id}.a`]),
      ...moments.map((m) => `hero.alt.${m}`),
    ];
    expect(keys.filter((key) => !italian.has(key))).toEqual([]);
    expect(t('chiave.che.manca')).toBe('chiave.che.manca');
  });
});

describe('contenuti', () => {
  it('ogni immagine usata esiste nelle due misure', () => {
    const used = new Set([...rooms.map((r) => r.image), ...gallery.map((p) => p.src), ...moments.map((m) => `living-${m}`)]);
    used.forEach((name) => {
      expect(imageSizes[name], name).toBeDefined();
      expect(existsSync(`public/images/${name}.webp`), name).toBe(true);
      expect(existsSync(`public/images/${name}-640.webp`), name).toBe(true);
    });
  });

  it('i posti letto corrispondono agli ospiti dichiarati', () => {
    const beds = sleepingZones.flatMap((zone) => zone.beds);
    expect(beds.reduce((sum, bed) => sum + bed.guests, 0)).toBe(site.capacity.guests);
    expect(sleepingZones).toHaveLength(site.capacity.bedrooms);
  });

  it('assegna ogni ora del giorno a un momento', () => {
    expect([5, 6, 12, 13, 18, 19].map(momentFromHour)).toEqual(['evening', 'morning', 'morning', 'afternoon', 'afternoon', 'evening']);
  });
});
