import { $$ } from './dom.js';

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Rivela gli elementi `[data-reveal]` quando entrano nel viewport.
 * `data-reveal-delay` (ms) permette effetti a cascata.
 */
export function observeReveals(root = document) {
  const targets = $$('[data-reveal]:not(.is-visible)', root);
  if (reducedMotion() || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return () => {};
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.style.transitionDelay = `${el.dataset.revealDelay || 0}ms`;
        el.classList.add('is-visible');
        io.unobserve(el);
      });
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.1 },
  );
  targets.forEach((el) => io.observe(el));
  return () => io.disconnect();
}
