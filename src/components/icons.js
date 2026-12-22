/**
 * Icone lineari 24×24.
 * Uso: icon('wifi') → stringa SVG.
 */
const paths = {
  wifi: '<path d="M2 9a15 15 0 0 1 20 0"/><path d="M5 12.5a10 10 0 0 1 14 0"/><path d="M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',
  snow: '<path d="M12 2v20M4.9 6.5l14.2 11M4.9 17.5l14.2-11"/><path d="m9 4 3 2 3-2M9 20l3-2 3 2"/>',
  desk: '<path d="M3 9h18M5 9v11M19 9v11M14 9v5h5"/><path d="M8 9V5h4v4"/>',
  flame: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
  oven: '<rect x="3" y="3" width="18" height="18" rx="1.5"/><path d="M3 8h18"/><rect x="6.5" y="11" width="11" height="7" rx="1"/><path d="M7 5.5h1M11 5.5h1"/>',
  fridge: '<rect x="5" y="2.5" width="14" height="19" rx="1.5"/><path d="M5 10h14M8.5 6v2M8.5 13v3"/>',
  washer: '<rect x="3.5" y="2.5" width="17" height="19" rx="1.5"/><circle cx="12" cy="13.5" r="5"/><path d="M3.5 6.5h17M7 4.5h1"/><path d="M9 14.5c1-1 2-1 3 0s2 1 3 0"/>',
  bed: '<path d="M2.5 19v-8.5h19V19M2.5 16h19M2.5 10.5V5"/><rect x="5" y="7.5" width="5" height="3" rx="1"/>',
  towel: '<path d="M6 3h12v15H6z"/><path d="M6 18v3h12v-3M9 3v15"/>',
  drop: '<path d="M12 2.5s6.5 7 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 9.5 12 2.5 12 2.5Z"/><path d="M9 14a3 3 0 0 0 3 3"/>',
  wind: '<path d="M3 8h11a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h7"/>',
  key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="m11 12 9.5-9.5M17 6l3 3M14.5 8.5l2 2"/>',
  shutter: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M12 3v18M6.5 7H10M6.5 11H10M6.5 15H10M14 7h3.5M14 11h3.5M14 15h3.5"/>',
  lift: '<rect x="4" y="2.5" width="16" height="19" rx="1.5"/><path d="M12 2.5v19M7 10l1.5-2L10 10M14 13l1.5 2 1.5-2"/>',
  bike: '<circle cx="6" cy="16" r="4"/><circle cx="18" cy="16" r="4"/><path d="m6 16 4-8h5l3 8M10 8l4 8H6M8.5 6H11M15 8l-.8-2.5H16.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  pin: '<path d="M12 21.5s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12Z"/><circle cx="12" cy="9.5" r="2.5"/>',
  plane: '<path d="M21 15.5 13.5 11V5a1.5 1.5 0 0 0-3 0v6L3 15.5V17l7.5-2.5V19L8 20.5V22l4-1 4 1v-1.5L13.5 19v-4.5L21 17z"/>',
  train: '<rect x="5" y="2.5" width="14" height="15" rx="3"/><path d="M5 11h14M8.5 21l2-3.5M15.5 21l-2-3.5"/><circle cx="9" cy="14.5" r=".8"/><circle cx="15" cy="14.5" r=".8"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowLeft: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  mail: '<rect x="2.5" y="5" width="19" height="14" rx="1.5"/><path d="m3 6 9 7 9-7"/>',
  external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
};

export function icon(name, { size = 24, label } = {}) {
  const a11y = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"';
  return `<svg class="icon icon--${name}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" ${a11y}>${paths[name] ?? ''}</svg>`;
}

/** Marchio: una lunetta, la mezza finestra sopra le porte dei palazzi. */
export const lunette = [
  'M5 38a19 19 0 0 1 38 0Z',
  'M16 38a8 8 0 0 1 16 0',
  'M24 30V19M18.3 32.3 10.6 24.6M29.7 32.3l7.7-7.7',
];

export function logoMark({ size = 40, animated = false } = {}) {
  return `<svg class="logo-mark${animated ? ' logo-mark--draw' : ''}" width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    ${lunette.map((d) => `<path pathLength="1" d="${d}"/>`).join('')}
  </svg>`;
}
