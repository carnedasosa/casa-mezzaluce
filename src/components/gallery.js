import { html, $, $$, picture, imageUrl } from '../core/dom.js';
import { t } from '../core/i18n.js';
import { gallery, galleryCategories } from '../data/gallery.js';
import { openLightbox } from './lightbox.js';

const caption = (photo) => t(`gallery.photos.${photo.src}`);

export default {
  render: () => html`
    <section class="gallery section" id="gallery">
      <div class="container">
        <header class="section-head gallery__head">
          <div>
            <p class="eyebrow" data-reveal>${t('gallery.eyebrow')}</p>
            <h2 class="display" data-reveal data-reveal-delay="80">${t('gallery.title')}</h2>
          </div>
          <div class="filters" role="group" aria-label="${t('gallery.filter')}" data-reveal data-reveal-delay="160">
            ${galleryCategories.map(
              (cat) => html`
                <button class="filters__btn" type="button" data-filter="${cat}" aria-pressed="${cat === 'all'}">
                  ${t(`gallery.filters.${cat}`)}
                </button>`,
            )}
          </div>
        </header>

        <ul class="gallery__grid">
          ${gallery.map(
            (photo, i) => html`
              <li class="gallery__item gallery__item--${photo.shape}" data-category="${photo.category}">
                <button class="gallery__btn" type="button" data-index="${i}" aria-label="${t('gallery.open')}: ${caption(photo)}">
                  ${picture(photo.src, { sizes: photo.shape === 'wide' ? '(max-width: 760px) 100vw, 50vw' : '(max-width: 760px) 50vw, 25vw' })}
                </button>
              </li>`,
          )}
        </ul>
        <p class="gallery__note">${t('gallery.note')}</p>
      </div>
    </section>
  `,

  mount(root) {
    const section = $('#gallery', root);
    const buttons = $$('[data-filter]', section);
    const items = $$('.gallery__item', section);

    buttons.forEach((btn) =>
      btn.addEventListener('click', () => {
        const { filter } = btn.dataset;
        buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        items.forEach((item) => (item.hidden = filter !== 'all' && item.dataset.category !== filter));
        section.classList.toggle('is-filtered', filter !== 'all');
      }),
    );

    section.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-index]');
      if (!trigger) return;
      const clicked = gallery[trigger.dataset.index];
      const visible = gallery.filter((_, i) => !items[i].hidden);
      openLightbox(visible.map((photo) => ({ src: imageUrl(photo.src), alt: caption(photo) })), visible.indexOf(clicked));
    });
  },
};
