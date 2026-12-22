/**
 * Foto della galleria: `src` è il file in public/images (senza misura né estensione),
 * la didascalia è in `gallery.photos.<src>`. `shape`: 'wide' | 'tall' | 'square'.
 */
export const galleryCategories = ['all', 'living', 'kitchen', 'bedroom', 'bath', 'details'];

export const gallery = [
  { src: 'living-afternoon', category: 'living', shape: 'wide' },
  { src: 'balcony', category: 'details', shape: 'tall' },
  { src: 'breakfast', category: 'kitchen', shape: 'square' },
  { src: 'linen', category: 'bedroom', shape: 'square' },
  { src: 'bath', category: 'bath', shape: 'tall' },
  { src: 'bedroom', category: 'bedroom', shape: 'wide' },
  { src: 'hall', category: 'details', shape: 'tall' },
  { src: 'kitchen', category: 'kitchen', shape: 'wide' },
  { src: 'floor', category: 'details', shape: 'wide' },
  { src: 'living-evening', category: 'living', shape: 'wide' },
  { src: 'twin', category: 'bedroom', shape: 'wide' },
];
