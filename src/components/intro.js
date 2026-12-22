import { html, picture } from '../core/dom.js';
import { t } from '../core/i18n.js';

/** Benvenuto: due archi affiancati, come una bifora. */
export default {
  render: () => html`
    <section class="intro section container">
      <div class="intro__text">
        <h2 class="display">${t('intro.title')}</h2>
        <p class="intro__body">${t('intro.body')}</p>
      </div>
      <div class="intro__window">
        ${picture('balcony', { alt: t('gallery.photos.balcony'), sizes: '(max-width: 900px) 45vw, 25vw', attrs: 'class="arch" loading="lazy"' })}
        ${picture('breakfast', { alt: t('gallery.photos.breakfast'), sizes: '(max-width: 900px) 45vw, 25vw', attrs: 'class="arch" loading="lazy"' })}
      </div>
    </section>
  `,
};
