/**
 * Dati della casa. È tutto inventato: Casa Mezzaluce non esiste.
 * `zone` è il centro indicativo del quartiere, non un indirizzo.
 */
export const site = {
  name: 'Casa Mezzaluce',
  repo: 'https://github.com/carnedasosa/casa-mezzaluce',
  author: { name: 'Alessio Tesoro', url: 'https://github.com/carnedasosa' },

  zone: { lat: 41.1192, lng: 16.8822, radius: 280 },

  capacity: { guests: 4, bedrooms: 2, sizeSqm: 72, floor: 3 },
  stay: { checkIn: { from: '15:00', to: '22:00' }, checkOut: '10:30' },

  /** `.example` è un dominio riservato: non può appartenere a nessuno (RFC 2606). */
  email: 'ciao@casamezzaluce.example',
};
