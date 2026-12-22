import { html, $, $$ } from '../core/dom.js';
import { t } from '../core/i18n.js';
import { reducedMotion } from '../core/motion.js';
import { site } from '../config/site.js';
import { dayPlan } from '../data/places.js';
import { placesByDistance } from '../utils/places.js';

/**
 * Leaflet si carica solo quando la mappa sta per entrare nello schermo:
 * non pesa sull'apertura della pagina.
 */
async function createMap(container, list) {
  const [{ default: L }] = await Promise.all([import('leaflet'), import('leaflet/dist/leaflet.css')]);
  const center = [site.zone.lat, site.zone.lng];

  const map = L.map(container, { scrollWheelZoom: false }).setView(center, 15);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(map);

  // Un'area, non un segnaposto: la casa non ha un indirizzo.
  L.circle(center, { radius: site.zone.radius, className: 'map-zone' })
    .bindTooltip(t('around.zone'), { permanent: true, direction: 'center', className: 'map-zone-label' })
    .addTo(map);

  const markers = new Map(
    list.map((place, i) => {
      const name = t(`around.places.${place.id}.name`);
      const marker = L.marker([place.lat, place.lng], {
        icon: L.divIcon({ className: 'map-pin', html: String(i + 1), iconSize: [30, 30], iconAnchor: [15, 15] }),
        title: name,
        alt: name,
      });
      return [place.id, marker.bindTooltip(name, { direction: 'top', offset: [0, -14] }).addTo(map)];
    }),
  );

  map.fitBounds(L.latLngBounds([center, ...list.map((p) => [p.lat, p.lng])]), { padding: [36, 36], animate: false });

  return {
    focus(id) {
      const marker = markers.get(id);
      map.flyTo(marker.getLatLng(), 16, { duration: 0.8, animate: !reducedMotion() });
      marker.openTooltip();
    },
    destroy: () => map.remove(),
  };
}

export default {
  render: () => html`
    <section class="around section" id="around">
      <div class="container">
        <h2 class="display" data-reveal>${t('around.title')}</h2>
        <p class="lead" data-reveal>${t('around.lead')}</p>

        <div class="around__grid">
          <div>
            <ol class="places">
              ${placesByDistance().map(
                (place, i) => html`
                  <li>
                    <button class="place" type="button" data-place="${place.id}" aria-pressed="false">
                      <span class="place__num">${i + 1}</span>
                      <span>
                        <span class="place__name">${t(`around.places.${place.id}.name`)}</span>
                        <span class="place__text">${t(`around.places.${place.id}.text`)}</span>
                      </span>
                      <span class="place__time">${t('around.minutes', { n: place.minutes })}</span>
                    </button>
                  </li>`,
              )}
            </ol>
            <p class="around__note">${t('around.walk')}</p>
          </div>
          <div class="map" data-map role="region" aria-label="${t('around.mapLabel')}"></div>
        </div>

        <h3 class="day__title" data-reveal>${t('around.dayTitle')}</h3>
        <div class="day">
          ${dayPlan.map(
            ({ moment, steps }) => html`
              <div class="day__part" data-moment="${moment}">
                <h4 class="day__moment">${t(`moments.${moment}.name`)}</h4>
                <dl>
                  ${steps.map(
                    (step) => html`
                      <div class="day__step">
                        <dt><time>${step.time}</time> ${t(`around.day.${step.id}.title`)}</dt>
                        <dd>${t(`around.day.${step.id}.text`)}</dd>
                      </div>`,
                  )}
                </dl>
              </div>`,
          )}
        </div>
      </div>
    </section>
  `,

  mount(root) {
    const container = $('[data-map]', root);
    const buttons = $$('[data-place]', root);
    let map = null;
    let disposed = false;

    const io = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        try {
          const instance = await createMap(container, placesByDistance());
          if (disposed) instance.destroy();
          else map = instance;
        } catch {
          if (!disposed) container.textContent = t('around.mapError');
        }
      },
      { rootMargin: '300px' },
    );
    io.observe(container);

    buttons.forEach((btn) =>
      btn.addEventListener('click', () => {
        buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        map?.focus(btn.dataset.place);
      }),
    );

    return () => {
      disposed = true;
      io.disconnect();
      map?.destroy();
    };
  },
};
