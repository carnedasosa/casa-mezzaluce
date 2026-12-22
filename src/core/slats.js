import { $, $$ } from './dom.js';
import { reducedMotion } from './motion.js';

const DURATION = 1100;
/** Se la foto tarda, la persiana si apre comunque: niente attese senza fine. */
const MAX_WAIT = 2500;

const imageReady = (image) =>
  Promise.race([image.decode().catch(() => {}), new Promise((resolve) => setTimeout(resolve, MAX_WAIT))]);

/**
 * Cambia immagine come si apre una persiana: la nuova foto compare
 * tra le stecche, che si allargano fino a coprire quella precedente.
 * Il disegno è una maschera CSS guidata da `--open` (vedi styles/ui.css).
 */
export function createSlats(container) {
  const layers = $$('[data-layer]', container);
  let top = 1;
  let active = null;

  return {
    async show(id, { animate = true } = {}) {
      const layer = layers.find((el) => el.dataset.layer === id);
      if (!layer || id === active) return;
      active = id;
      layers.forEach((el) => el.setAttribute('aria-hidden', String(el !== layer)));

      const image = $('img', layer);
      image.loading = 'eager';
      await imageReady(image);
      if (id !== active) return; // nel frattempo è stata scelta un'altra foto

      layer.style.zIndex = ++top;
      layer.classList.add('is-shown');
      if (!animate || reducedMotion()) return;
      layer.getAnimations().forEach((animation) => animation.cancel());
      layer.animate([{ '--open': 0 }, { '--open': 1 }], { duration: DURATION, easing: 'cubic-bezier(0.65, 0, 0.35, 1)' });
    },
  };
}
