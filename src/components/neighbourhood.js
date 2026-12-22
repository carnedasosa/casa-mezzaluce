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

  const map = L.map(container, { scrollWheelZoom: false, zoomControl: false }).setView(center, 15);
  // In alto a sinistra i pulsanti finirebbero sotto la curva dell'arco.
  L.control.zoom({ position: 'bottomleft' }).addTo(map);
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
    <section class="around section section--dark" id="around">
      <div class="container">
        <header class="section-head">
          <p class="eyebrow" data-reveal>${t('around.eyebrow')}</p>
          <h2 class="display" data-reveal data-reveal-delay="80">${t('around.title')}</h2>
          <p class="lead" data-reveal data-reveal-delay="160">${t('around.lead')}</p>
        </header>

        <div class="around__grid">
          <div data-reveal><ol class="places">
            ${placesByDistance().map(
              (place, i) => html`
                <li>
                  <button class="place" type="button" data-place="${place.id}" aria-pressed="false">
                    <span class="place__num">${i + 1}</span>
                    <span class="place__body">
                      <span class="place__name">${t(`around.places.${place.id}.name`)}</span>
                      <span class="place__text">${t(`around.places.${place.id}.text`)}</span>
                    </span>
                    <span class="place__time">
                      <strong>${t('around.minutes', { n: place.minutes })}</strong>
                      <small>${t(`around.kinds.${place.kind}`)}</small>
                    </span>
                  </button>
                </li>`,
            )}
          </ol>
            <p class="around__note">${t('around.walk')}</p></div>
          <div class="map arch-soft" data-map role="region" aria-label="${t('around.mapLabel')}" data-reveal data-reveal-delay="120"></div>
        </div>

        <div class="day">
          <h3 class="day__title" data-reveal>${t('around.dayTitle')}</h3>
          <ol class="day__line">
            ${dayPlan.map(
              (step, i) => html`
                <li class="day__step" data-reveal data-reveal-delay="${i * 70}">
                  <time class="day__time">${step.time}</time>
                  <p class="day__name">${t(`around.day.${step.id}.title`)}</p>
                  <p class="day__text">${t(`around.day.${step.id}.text`)}</p>
                </li>`,
            )}
          </ol>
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
        buttons.forEach((b) => {
          b.classList.toggle('is-active', b === btn);
          b.setAttribute('aria-pressed', String(b === btn));
        });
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
