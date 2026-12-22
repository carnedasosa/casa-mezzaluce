import { html } from '../core/dom.js';
import { t } from '../core/i18n.js';
import { site } from '../config/site.js';
import { faq } from '../data/faq.js';
import { minutesTo } from '../utils/places.js';
import { icon } from './icons.js';

const { stay } = site;

export default {
  render: () => html`
    <section class="info section container" id="info">
      <div>
        <h2 class="display section-title" data-reveal>${t('info.title')}</h2>
        <dl class="info__list" data-reveal>
          <div>${icon('clock')}<dt>${t('info.checkin.title')}</dt><dd>${t('info.checkin.text', stay.checkIn)}</dd></div>
          <div>${icon('key')}<dt>${t('info.checkout.title')}</dt><dd>${t('info.checkout.text', { time: stay.checkOut })}</dd></div>
          <div>
            ${icon('train')}<dt>${t('info.arrive.title')}</dt>
            <dd>${t('info.arrive.airport')}</dd>
            <dd>${t('info.arrive.train', { n: minutesTo('stazione') })}</dd>
          </div>
        </dl>
      </div>

      <div class="faq" data-reveal>
        <h3 class="faq__title">${t('faq.title')}</h3>
        ${faq.map(
          (id) => html`
            <details class="faq__item" name="faq">
              <summary>${t(`faq.items.${id}.q`)}${icon('plus', { size: 20 })}</summary>
              <p>${t(`faq.items.${id}.a`)}</p>
            </details>`,
        )}
      </div>
    </section>
  `,
};
