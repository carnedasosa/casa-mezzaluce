/**
 * Luoghi pubblici intorno alla zona. Coordinate da OpenStreetMap; i minuti a piedi
 * sono calcolati da utils/geo.js a partire dal centro della zona in config/site.js.
 */
export const places = [
  { id: 'pinacoteca', lat: 41.12139, lng: 16.88123 },
  { id: 'panepomodoro', lat: 41.11836, lng: 16.89183 },
  { id: 'petruzzelli', lat: 41.12356, lng: 16.87316 },
  { id: 'lanze', lat: 41.12572, lng: 16.87451 },
  { id: 'margherita', lat: 41.12636, lng: 16.87286 },
  { id: 'stazione', lat: 41.11795, lng: 16.87024 },
  { id: 'ferrarese', lat: 41.12693, lng: 16.87175 },
  { id: 'sannicola', lat: 41.13027, lng: 16.87019 },
  { id: 'castello', lat: 41.1283, lng: 16.86638 },
];

/** "Una giornata": tre momenti, gli stessi che cambiano la luce della pagina. */
export const dayPlan = [
  { moment: 'morning', steps: [{ time: '08:30', id: 'breakfast' }, { time: '10:00', id: 'oldtown' }] },
  { moment: 'afternoon', steps: [{ time: '14:00', id: 'rest' }, { time: '17:00', id: 'swim' }] },
  { moment: 'evening', steps: [{ time: '19:30', id: 'seafront' }, { time: '21:30', id: 'dinner' }] },
];
