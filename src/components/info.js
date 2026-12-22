import { html, $$ } from '../core/dom.js';
import { t } from '../core/i18n.js';
import { site } from '../config/site.js';
import { faq } from '../data/faq.js';
import { minutesTo } from '../utils/places.js';
import { icon } from './icons.js';

const { stay } = site;

/** Una riga: a sinistra di cosa si parla, a destra cosa serve sapere. */
const row = (title, body) => html`
  <div class="info__row">
    <dt>${title}</dt>
    <dd>${body}</dd>
  </div>
`;

export default {
  render: () => html`
    <section class="info section section--tinted" id="info">
      <div class="container">
        <h2 class="display">${t('info.title')}</h2>

        <div class="info__grid">
          <dl class="info__list">
            ${row(t('info.checkin.title'), html`<span class="info__time">${stay.checkIn.from}–${stay.checkIn.to}</span>`)}
            ${row(t('info.checkout.title'), html`<span class="info__time">${stay.checkOut}</span>`)}
            ${row(t('info.selfcheckin.title'), t('info.selfcheckin.text'))}
            ${row(t('info.lift.title'), t('info.lift.text'))}
            ${row(t('info.arrive.title'), html`<p>${t('info.arrive.airport')}</p><p>${t('info.arrive.train', { n: minutesTo('stazione') })}</p>`)}
          </dl>

          <div class="faq">
            <h3 class="faq__title">${t('faq.title')}</h3>
            ${faq.map(
              (id) => html`
                <details class="faq__item" name="faq">
                  <summary>${t(`faq.items.${id}.q`)}<span class="faq__icon">${icon('plus', { size: 18 })}</span></summary>
                  <p>${t(`faq.items.${id}.a`)}</p>
                </details>`,
            )}
          </div>
        </div>
      </div>
    </section>
  `,

  /** Accordion esclusivo: aprendo una domanda si chiudono le altre
   *  (fallback per i browser che non supportano `<details name>`). */
  mount(root) {
    const items = $$('.faq__item', root);
    const onToggle = (event) => {
      if (!event.target.open) return;
      items.forEach((item) => {
        if (item !== event.target) item.open = false;
      });
    };
    items.forEach((item) => item.addEventListener('toggle', onToggle));
    return () => items.forEach((item) => item.removeEventListener('toggle', onToggle));
  },
};
