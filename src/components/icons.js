/**
 * Icone lineari 24×24.
 * Uso: icon('plus') → stringa SVG.
 */
const paths = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowLeft: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
};

export function icon(name, { size = 24, label } = {}) {
  const a11y = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"';
  return `<svg class="icon icon--${name}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" ${a11y}>${paths[name] ?? ''}</svg>`;
}

/** Marchio: una lunetta, la mezza finestra sopra le porte dei palazzi. */
const lunette = [
  'M5 38a19 19 0 0 1 38 0Z',
  'M16 38a8 8 0 0 1 16 0',
  'M24 30V19M18.3 32.3 10.6 24.6M29.7 32.3l7.7-7.7',
];

export function logoMark({ size = 40, animated = false } = {}) {
  return `<svg class="logo-mark${animated ? ' logo-mark--draw' : ''}" width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    ${lunette.map((d) => `<path pathLength="1" d="${d}"/>`).join('')}
  </svg>`;
}
