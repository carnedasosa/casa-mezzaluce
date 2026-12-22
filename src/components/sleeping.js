import { html, $$ } from '../core/dom.js';
import { t } from '../core/i18n.js';
import { sleepingZones, otherZones } from '../data/sleeping.js';

/** Ingombro dei letti in unità del viewBox. */
const bedSize = { double: { w: 112, h: 124 }, single: { w: 66, h: 124 } };

const guestsOf = (zone) => zone.beds.reduce((sum, bed) => sum + bed.guests, 0);
const guestLabel = (n) => t(n === 1 ? 'sleep.guest' : 'sleep.guests', { n });
const bedsLabel = (zone) => t(zone.beds.length > 1 ? 'sleep.beds.twin' : 'sleep.beds.double');

/** Dispone i letti affiancati a destra, con la testiera sul muro in basso. */
function bedsSvg({ area, beds }) {
  let x = area.x + area.w - 18;
  return beds.map((bed) => {
    const { w, h } = bedSize[bed.id];
    x -= w;
    const y = area.y + area.h - h;
    const shape = html`
      <g class="plan__bed">
        <rect x="${x}" y="${y}" width="${w}" height="${h}" />
        <path d="M${x} ${y + h - 38}h${w}" />
      </g>`;
    x -= 34;
    return shape;
  });
}

function zoneSvg(zone, sleeps = false) {
  const { x, y, w, h } = zone.area;
  return html`
    <g class="plan__zone${sleeps ? ' plan__zone--sleep' : ''}"${sleeps ? ` data-zone="${zone.id}"` : ''}>
      <rect class="plan__room" x="${x}" y="${y}" width="${w}" height="${h}" />
      <text class="plan__label" x="${x + 14}" y="${y + 31}">${t(`sleep.zones.${zone.id}`)}</text>
      ${sleeps && bedsSvg(zone)}
    </g>`;
}

export default {
  render: () => html`
    <section class="sleeping section" id="sleep">
      <div class="container sleeping__grid">
        <div>
          <h2 class="display" data-reveal>${t('sleep.title')}</h2>
          <p class="lead" data-reveal>${t('sleep.lead')}</p>
          <div class="zones" data-reveal>
            ${sleepingZones.map(
              (zone, i) => html`
                <button class="zones__item" type="button" data-zone-item="${zone.id}" aria-pressed="${i === 0}">
                  <span class="zones__name">${t(`sleep.zones.${zone.id}`)}</span>
                  <span>${bedsLabel(zone)}, ${guestLabel(guestsOf(zone))}</span>
                </button>`,
            )}
          </div>
        </div>

        <figure class="plan" data-reveal>
          <svg viewBox="0 0 720 520" role="img" aria-label="${t('sleep.plan')}">
            <rect class="plan__balcony" x="80" y="10" width="200" height="40" />
            <text class="plan__label plan__label--small" x="94" y="36">${t('sleep.zones.balcony')}</text>
            ${otherZones.map((zone) => zoneSvg(zone))}
            ${sleepingZones.map((zone) => zoneSvg(zone, true))}
            <path class="plan__opening" d="M140 50h80M420 50h56M610 50h36M250 250h50M400 250h50M600 250h50M300 316h50M400 316h50M700 262v42M70 500h70M400 500h60" />
          </svg>
          <figcaption>${t('sleep.note')}</figcaption>
        </figure>
      </div>
    </section>
  `,

  mount(root) {
    const zones = $$('[data-zone]', root);
    const items = $$('[data-zone-item]', root);

    const select = (id) => {
      zones.forEach((el) => el.classList.toggle('is-active', el.dataset.zone === id));
      items.forEach((el) => el.setAttribute('aria-pressed', String(el.dataset.zoneItem === id)));
    };
    select(sleepingZones[0].id);

    items.forEach((el) => el.addEventListener('click', () => select(el.dataset.zoneItem)));
    zones.forEach((el) => el.addEventListener('click', () => select(el.dataset.zone)));
  },
};
