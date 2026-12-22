import { t, getLang, onLangChange } from './core/i18n.js';
import { getMoment, onMomentChange } from './core/daylight.js';
import { observeReveals } from './core/motion.js';
import { $ } from './core/dom.js';

import header from './components/header.js';
import hero from './components/hero.js';
import intro from './components/intro.js';
import story from './components/story.js';
import sleeping from './components/sleeping.js';
import amenities from './components/amenities.js';
import gallery from './components/gallery.js';
import neighbourhood from './components/neighbourhood.js';
import info from './components/info.js';
import booking from './components/booking.js';
import footer from './components/footer.js';

/**
 * Ordine delle sezioni nella pagina. Per aggiungerne una basta creare
 * un modulo con `render()` (e, se serve, `mount(root)`) e inserirlo qui.
 */
const pageSections = [hero, intro, story, sleeping, amenities, gallery, neighbourhood, info, booking];
const allComponents = [header, ...pageSections, footer];

let cleanups = [];

function updateDocumentMeta() {
  document.documentElement.lang = getLang();
  document.title = t('meta.title');
  $('meta[name="description"]')?.setAttribute('content', t('meta.description'));
  $('.skip-link').textContent = t('nav.skip');
}

/** I colori della pagina seguono l'ora scelta. */
function applyMoment(moment) {
  document.documentElement.dataset.moment = moment;
  const background = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
  $('meta[name="theme-color"]')?.setAttribute('content', background);
}

function render(root) {
  cleanups.forEach((fn) => fn?.());
  root.innerHTML = `${header.render()}<main id="main" tabindex="-1">${pageSections.map((s) => s.render()).join('')}</main>${footer.render()}`;

  cleanups = allComponents.map((component) => component.mount?.(root));
  cleanups.push(observeReveals(root));
  updateDocumentMeta();
}

export function createApp(root) {
  applyMoment(getMoment());
  onMomentChange(applyMoment);
  render(root);

  onLangChange((lang) => {
    // Nuovo rendering: si conservano la posizione di lettura e il focus sul pulsante della lingua.
    const y = window.scrollY;
    render(root);
    window.scrollTo({ top: y, behavior: 'instant' });
    $(`[data-lang="${lang}"]`, root)?.focus({ preventScroll: true });
  });
}
