import { html } from '../core/dom.js';
import { t, getLang } from '../core/i18n.js';
import { amenityGroups } from '../data/amenities.js';

/** ['Forno', 'Frigorifero', 'Lavatrice'] → "Forno, frigorifero e lavatrice" */
const sentence = (items) =>
  new Intl.ListFormat(getLang()).format(items.map((item, i) => (i ? item[0].toLowerCase() + item.slice(1) : item)));

export default {
  render: () => html`
    <section class="amenities section container" id="amenities">
      <h2 class="display">${t('amenities.title')}</h2>
      <dl class="amenities__list">
        ${amenityGroups.map(
          (group) => html`
            <div class="amenities__row">
              <dt>${t(`amenities.groups.${group.id}`)}</dt>
              <dd>${sentence(group.items.map((id) => t(`amenities.items.${id}`)))}.</dd>
            </div>`,
        )}
      </dl>
    </section>
  `,
};
