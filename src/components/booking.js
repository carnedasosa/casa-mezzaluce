import { html, $, $$, picture } from '../core/dom.js';
import { t } from '../core/i18n.js';
import { site } from '../config/site.js';
import { composeMessage, guestsLabel, nightsLabel, validateRequest } from '../services/booking.js';
import { addDays, nightsBetween, toInputDate } from '../utils/dates.js';
import { icon } from './icons.js';

const today = () => toInputDate(new Date());

/** Ciò che è stato scritto nel modulo sopravvive al cambio di lingua. Resta in memoria, non viene salvato. */
let draft = null;

export default {
  render: () => html`
    <section class="book section" id="book">
      <div class="container book__grid">
        <div class="book__intro">
          <h2 class="display" data-reveal>${t('book.title')}</h2>
          <p class="lead" data-reveal>${t('book.lead')}</p>
          <div class="book__photo" data-reveal>${picture('balcony', { alt: t('gallery.photos.balcony'), sizes: '(max-width: 900px) 1px, 40vw' })}</div>
        </div>

        <div class="book__card">
          <form data-booking novalidate>
            <div class="book__dates">
              <label class="field"><span>${t('book.checkin')}</span><input type="date" name="checkin" required aria-describedby="book-summary" /></label>
              <label class="field"><span>${t('book.checkout')}</span><input type="date" name="checkout" required aria-describedby="book-summary" /></label>
            </div>
            <div class="field" role="group" aria-labelledby="guests-label">
              <span id="guests-label">${t('book.guests')}</span>
              <div class="stepper">
                <button type="button" data-guests="-1" aria-label="${t('book.less')}">${icon('minus', { size: 20 })}</button>
                <output name="guestsOut"></output>
                <button type="button" data-guests="1" aria-label="${t('book.more')}">${icon('plus', { size: 20 })}</button>
              </div>
              <input type="hidden" name="guests" />
            </div>
            <label class="field"><span>${t('book.name')}</span><input type="text" name="name" autocomplete="off" maxlength="80" /></label>
            <label class="field"><span>${t('book.message')}</span><textarea name="message" rows="3" maxlength="500" placeholder="${t('book.messagePlaceholder')}"></textarea></label>
            <p class="book__summary" id="book-summary" data-summary aria-live="polite"></p>
            <button class="btn btn--solid btn--block" type="submit">${t('book.submit')}</button>
          </form>

          <div class="book__done" data-done tabindex="-1" hidden>
            <h3>${t('book.doneTitle')}</h3>
            <p>${t('book.doneText')}</p>
            <blockquote data-message></blockquote>
            <button class="btn btn--line" type="button" data-again>${t('book.again')}</button>
          </div>
        </div>
      </div>
    </section>
  `,

  mount(root) {
    const form = $('[data-booking]', root);
    const done = $('[data-done]', root);
    const summary = $('[data-summary]', form);
    const steppers = $$('[data-guests]', form);
    const { checkin, checkout, guests, guestsOut } = form.elements;

    const initial = draft ?? { checkin: addDays(today(), 7), checkout: addDays(today(), 10), guests: '2' };
    Object.entries(initial).forEach(([name, value]) => (form.elements[name].value = value));

    const read = () => {
      const data = Object.fromEntries(new FormData(form));
      return { ...data, guests: Number(data.guests) };
    };

    /** Aggiorna il riepilogo e restituisce true se la richiesta è valida. */
    const update = () => {
      const request = read();
      const error = validateRequest(request, today());
      checkin.min = today();
      checkout.min = addDays(request.checkin || today(), 1);
      guestsOut.value = guestsLabel(request.guests);
      steppers[0].disabled = request.guests <= 1;
      steppers[1].disabled = request.guests >= site.capacity.guests;
      summary.classList.toggle('is-error', Boolean(error));
      summary.textContent = error ? t(error) : nightsLabel(nightsBetween(request.checkin, request.checkout));
      [checkin, checkout].forEach((input) => input.setAttribute('aria-invalid', String(Boolean(error))));
      return !error;
    };

    form.addEventListener('input', () => {
      update();
      draft = read();
    });
    checkin.addEventListener('change', () => {
      if (checkin.value && !nightsBetween(checkin.value, checkout.value)) checkout.value = addDays(checkin.value, 1);
      update();
      draft = read();
    });
    steppers.forEach((btn) =>
      btn.addEventListener('click', () => {
        guests.value = Math.min(Math.max(Number(guests.value) + Number(btn.dataset.guests), 1), site.capacity.guests);
        update();
        draft = read();
      }),
    );

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!update()) {
        checkin.focus();
        return;
      }
      $('[data-message]', done).textContent = composeMessage(read());
      form.hidden = true;
      done.hidden = false;
      done.focus({ preventScroll: true });
      done.scrollIntoView({ block: 'nearest' });
    });

    $('[data-again]', done).addEventListener('click', () => {
      done.hidden = true;
      form.hidden = false;
      checkin.focus();
    });

    update();
  },
};
