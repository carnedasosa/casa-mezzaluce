import { html } from '../core/dom.js';
import { t } from '../core/i18n.js';
import { site } from '../config/site.js';
import { logoMark } from './icons.js';

export default {
  render: () => html`
    <footer class="footer">
      <div class="container">
        <p class="footer__name">${logoMark({ size: 56 })}${site.name}</p>
        <div class="footer__grid">
          <p class="footer__demo">${t('footer.demo')}</p>
          <div>
            <h2 class="footer__title">${t('footer.area')}</h2>
            <p>${t('footer.district')}</p>
          </div>
          <div>
            <h2 class="footer__title">${t('footer.contact')}</h2>
            <p>${site.email}</p>
          </div>
          <div>
            <h2 class="footer__title">${t('footer.project')}</h2>
            <p><a href="${site.author.url}">${t('footer.by', { name: site.author.name })}</a></p>
            <p><a href="${site.repo}">${t('footer.code')}</a></p>
          </div>
        </div>
        <a class="footer__top" href="#top">${t('footer.top')}</a>
      </div>
    </footer>
  `,
};
