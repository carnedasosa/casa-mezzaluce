import { html, $, picture } from '../core/dom.js';
import { t } from '../core/i18n.js';
import { onScrollProgress, reducedMotion } from '../core/motion.js';
import { site } from '../config/site.js';
import { minutesTo } from '../utils/places.js';

/** Divide un testo in parole animabili singolarmente. */
const words = (text, offset = 0) =>
  text
    .split(' ')
    .map((word, i) => html`<span class="word"><span style="--i:${i + offset}">${word}</span></span>`)
    .join(' ');

export default {
  render: () => {
    const top = t('hero.titleTop');
    return html`
      <section class="hero" id="top" data-hero>
        <div class="hero__sticky">
          <div class="hero__copy container">
            <h1 class="hero__title">
              <span class="hero__line">${words(top)}</span>
              <span class="hero__line hero__line--second">${words(t('hero.titleBottom'), top.split(' ').length)}</span>
            </h1>
            <p class="hero__lead">${t('hero.lead')}</p>
            <div class="hero__actions">
              <a class="btn btn--light" href="#book">${t('hero.ctaBook')}</a>
              <a class="btn btn--ghost-light" href="#story">${t('hero.ctaTour')}</a>
            </div>
            <p class="hero__facts">${t('hero.facts', { ...site.capacity, sqm: site.capacity.sizeSqm, walk: minutesTo('pinacoteca') })}</p>
          </div>

          <figure class="hero__arch">${picture('living-morning', { alt: t('hero.alt'), attrs: 'fetchpriority="high"' })}</figure>
        </div>
      </section>
    `;
  },

  mount(root) {
    const hero = $('[data-hero]', root);
    requestAnimationFrame(() => hero.classList.add('is-ready'));
    if (reducedMotion()) return undefined;
    return onScrollProgress(hero, (p) => hero.style.setProperty('--p', p.toFixed(4)));
  },
};
