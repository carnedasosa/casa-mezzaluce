import { imageSizes } from '../data/images.js';

/**
 * Tag template minimale: unisce gli array e ignora null/undefined/false,
 * così i componenti possono usare `.map()` e condizioni inline.
 * Non fa escape: i testi arrivano solo dai file di lingua. Ciò che scrive
 * l'utente entra nella pagina con `textContent`, mai da qui.
 */
export function html(strings, ...values) {
  return strings.reduce((out, str, i) => out + str + toString(values[i]), '');
}

function toString(value) {
  if (value == null || value === false) return '';
  if (Array.isArray(value)) return value.map(toString).join('');
  return String(value);
}

export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

export const imageUrl = (name, small = false) => `${import.meta.env.BASE_URL}images/${name}${small ? '-640' : ''}.webp`;

/** <img> con le due misure disponibili e le dimensioni reali, per non far saltare la pagina. */
export function picture(name, { alt = '', sizes = '100vw', attrs = 'loading="lazy"' } = {}) {
  const [width, height] = imageSizes[name];
  return `<img src="${imageUrl(name)}" srcset="${imageUrl(name, true)} 640w, ${imageUrl(name)} ${width}w" sizes="${sizes}" width="${width}" height="${height}" alt="${alt}" decoding="async" ${attrs} />`;
}
