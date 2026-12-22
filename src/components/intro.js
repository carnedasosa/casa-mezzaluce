import { html, picture } from '../core/dom.js';
import { t } from '../core/i18n.js';
import { site } from '../config/site.js';

const facts = () => [
  [site.capacity.guests, t('intro.facts.guests')],
  [site.capacity.bedrooms, t('intro.facts.bedrooms')],
  [site.capacity.sizeSqm, t('intro.facts.sqm')],
  [`${site.capacity.floor}°`, t('intro.facts.floor')],
];

export default {
  render: () => html`
    <section class="intro section container">
      <div class="intro__text">
        <h2 class="display" data-reveal>${t('intro.title')}</h2>
        <p class="lead" data-reveal>${t('intro.body')}</p>
        <ul class="intro__facts" data-reveal>
          ${facts().map(([value, label]) => html`<li><strong>${value}</strong> ${label}</li>`)}
        </ul>
      </div>
      <div class="intro__media" data-reveal>
        ${picture('floor', { alt: t('intro.alt'), sizes: '(max-width: 900px) 100vw, 50vw' })}
      </div>
    </section>
  `,
};
