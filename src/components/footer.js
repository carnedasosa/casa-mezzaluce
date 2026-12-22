import { html } from '../core/dom.js';
import { t } from '../core/i18n.js';
import { site } from '../config/site.js';
import { logoMark } from './icons.js';

export default {
  render: () => html`
    <footer class="footer">
      <div class="container">
        <p class="footer__motto" data-reveal>${t('motto')}.</p>

        <div class="footer__grid">
          <div class="footer__brand">
            ${logoMark({ size: 52 })}
            <p class="footer__name"><em>Casa</em> Mezzaluce</p>
            <p class="footer__tagline">${t('footer.district')}</p>
          </div>
          <div>
            <h2 class="footer__title">${t('footer.contact')}</h2>
            <p>${site.email}</p>
          </div>
          <div>
            <h2 class="footer__title">${t('footer.project')}</h2>
            <ul class="footer__links">
              <li><a href="${site.author.url}">${t('footer.by', { name: site.author.name })}</a></li>
              <li><a href="${site.repo}">${t('footer.code')}</a></li>
            </ul>
          </div>
          <div>
            <h2 class="footer__title">${t('footer.explore')}</h2>
            <ul class="footer__links">
              ${['story', 'gallery', 'around', 'info', 'book'].map((id) => html`<li><a href="#${id}">${t(`nav.${id}`)}</a></li>`)}
            </ul>
          </div>
        </div>

        <div class="footer__bottom">
          <p>${t('footer.demo')}</p>
          <a href="#top">${t('footer.top')} ↑</a>
        </div>
      </div>
    </footer>
  `,
};
