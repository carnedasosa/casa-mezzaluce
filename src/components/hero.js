import { html, $, $$, picture } from '../core/dom.js';
import { t } from '../core/i18n.js';
import { moments, getMoment, setMoment, onMomentChange, nextMoment } from '../core/daylight.js';
import { createSlats } from '../core/slats.js';
import { reducedMotion } from '../core/motion.js';
import { minutesTo } from '../utils/places.js';
import { icon } from './icons.js';

const AUTOPLAY_MS = 4500;

/** Il giro automatico delle ore parte una volta sola per visita. */
let autoplayDone = false;

export default {
  render: () => html`
    <section class="hero" id="top">
      <div class="hero__stage" data-stage>
        ${moments.map(
          (m) => html`
            <div class="slats" data-layer="${m}">
              ${picture(`living-${m}`, { alt: t(`hero.alt.${m}`), attrs: m === getMoment() ? 'fetchpriority="high"' : '' })}
            </div>`,
        )}
      </div>

      <div class="hero__panel container">
        <div class="hero__copy">
          <h1 class="hero__title">${t('hero.title')}</h1>
          <p class="lead">${t('hero.lead', { n: minutesTo('pinacoteca') })}</p>
          <div class="hero__actions">
            <a class="btn btn--solid" href="#book">${t('hero.ctaBook')} ${icon('arrow', { size: 18 })}</a>
            <a class="btn btn--line" href="#story">${t('hero.ctaTour')}</a>
          </div>
        </div>

        <fieldset class="hours">
          <legend class="hours__legend">${t('hero.chooser')}</legend>
          ${moments.map(
            (m) => html`
              <label class="hours__item">
                <input type="radio" name="moment" value="${m}"${m === getMoment() ? ' checked' : ''} />
                <span class="hours__time">${t(`moments.${m}.time`)}</span>
                <span class="hours__name">${t(`moments.${m}.name`)}</span>
              </label>`,
          )}
          <p class="hours__text" data-moment-text>${t(`moments.${getMoment()}.text`)}</p>
        </fieldset>
      </div>
    </section>
  `,

  mount(root) {
    const hero = $('.hero', root);
    const slats = createSlats($('[data-stage]', hero));
    const radios = $$('[name="moment"]', hero);
    const text = $('[data-moment-text]', hero);

    slats.show(getMoment(), { animate: !autoplayDone });

    const stopListening = onMomentChange((moment) => {
      slats.show(moment);
      radios.forEach((radio) => (radio.checked = radio.value === moment));
      text.textContent = t(`moments.${moment}.text`);
    });

    // All'arrivo la pagina fa un giro completo delle ore, per mostrare che cambiano.
    // Si ferma al primo gesto, quando l'apertura esce dallo schermo o alla fine del giro.
    let timer = 0;
    const stopAutoplay = () => {
      autoplayDone = true;
      clearInterval(timer);
    };
    if (!autoplayDone && !reducedMotion()) {
      let left = moments.length;
      timer = setInterval(() => {
        if (document.hidden) return;
        setMoment(nextMoment(getMoment()));
        if (--left === 0) stopAutoplay();
      }, AUTOPLAY_MS);
    }
    const events = ['pointerdown', 'keydown', 'wheel', 'touchmove'];
    events.forEach((name) => window.addEventListener(name, stopAutoplay, { passive: true, once: true }));
    radios.forEach((radio) => radio.addEventListener('change', () => {
      stopAutoplay();
      setMoment(radio.value);
    }));
    const io = new IntersectionObserver(([entry]) => !entry.isIntersecting && stopAutoplay());
    io.observe(hero);

    return () => {
      clearInterval(timer);
      stopListening();
      io.disconnect();
      events.forEach((name) => window.removeEventListener(name, stopAutoplay));
    };
  },
};
