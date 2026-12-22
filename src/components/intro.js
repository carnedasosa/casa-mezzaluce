import { html, picture } from '../core/dom.js';
import { t } from '../core/i18n.js';

/** Benvenuto: due foto affiancate, appoggiate su una fascia di cementine. */
export default {
  render: () => html`
    <section class="intro section container">
      <div class="intro__text">
        <h2 class="display">${t('intro.title')}</h2>
        <p class="intro__body">${t('intro.body')}</p>
      </div>
      <div class="intro__photos">
        ${picture('balcony', { alt: t('gallery.photos.balcony'), sizes: '(max-width: 900px) 45vw, 25vw', attrs: 'loading="lazy"' })}
        ${picture('breakfast', { alt: t('gallery.photos.breakfast'), sizes: '(max-width: 900px) 45vw, 25vw', attrs: 'loading="lazy"' })}
      </div>
    </section>
  `,
};
