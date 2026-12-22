import { html } from '../core/dom.js';
import { t } from '../core/i18n.js';
import { amenityGroups } from '../data/amenities.js';
import { icon } from './icons.js';

export default {
  render: () => html`
    <section class="amenities section container">
      <h2 class="display section-title" data-reveal>${t('amenities.title')}</h2>
      <div class="amenities__grid" data-reveal>
        ${amenityGroups.map(
          (group) => html`
            <div>
              <h3 class="amenities__title">${t(`amenities.groups.${group.id}`)}</h3>
              <ul class="amenities__list">
                ${group.items.map((item) => html`<li>${icon(item.icon, { size: 22 })}${t(`amenities.items.${item.id}`)}</li>`)}
              </ul>
            </div>`,
        )}
      </div>
    </section>
  `,
};
