import { html, $, $$, picture } from '../core/dom.js';
import { t } from '../core/i18n.js';
import { createSlats } from '../core/slats.js';
import { rooms } from '../data/rooms.js';

/** "Piano a induzione, forno, tavolo per quattro." */
const factsLine = (room) => {
  const [first, ...rest] = room.facts.map((fact) => t(`facts.${fact}`));
  return `${[first, ...rest.map((text) => text.toLowerCase())].join(', ')}.`;
};

/**
 * Le stanze: i testi scorrono, la foto resta ferma e cambia "a persiana"
 * con la stanza che si sta leggendo. Su schermi stretti ogni testo ha la sua foto.
 */
export default {
  render: () => html`
    <section class="story section" id="story">
      <div class="container">
        <h2 class="display section-title" data-reveal>${t('story.title')}</h2>

        <div class="story__grid">
          <div class="story__media" data-stage aria-hidden="true">
            ${rooms.map(
              (room) => html`<div class="slats" data-layer="${room.id}">${picture(room.image, { sizes: '(max-width: 900px) 1px, 55vw' })}</div>`,
            )}
          </div>

          <div class="story__steps">
            ${rooms.map(
              (room) => html`
                <article class="story__step" data-step="${room.id}">
                  <div class="story__inline">${picture(room.image, { sizes: '(max-width: 900px) 100vw, 1px' })}</div>
                  <h3 class="story__title">${t(`rooms.${room.id}.name`)}</h3>
                  <p class="story__text">${t(`rooms.${room.id}.text`)}</p>
                  <p class="story__facts">${factsLine(room)}</p>
                </article>`,
            )}
          </div>
        </div>
      </div>
    </section>
  `,

  mount(root) {
    const slats = createSlats($('.story [data-stage]', root));
    slats.show(rooms[0].id, { animate: false });

    const io = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && slats.show(entry.target.dataset.step)),
      { rootMargin: '-50% 0px -50% 0px' },
    );
    $$('[data-step]', root).forEach((step) => io.observe(step));
    return () => io.disconnect();
  },
};
