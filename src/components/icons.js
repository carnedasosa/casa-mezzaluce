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

/** Marchio: una cementina, la piastrella dei pavimenti di casa. */
const tile = [
  'M6 6h36v36H6Z',
  'M24 6l18 18-18 18L6 24Z',
  'M24 17l7 7-7 7-7-7Z',
];

export function logoMark({ size = 40, animated = false } = {}) {
  return `<svg class="logo-mark${animated ? ' logo-mark--draw' : ''}" width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    ${tile.map((d) => `<path pathLength="1" d="${d}"/>`).join('')}
  </svg>`;
}
