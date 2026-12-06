/*
 * Scroll-triggered reveals and staggered entrances (architecture.md section 23.4, requirements.md FR-18).
 *
 * Progressive enhancement, deliberately one-directional:
 * - Content is visible by default. motion.css pre-hides [data-reveal] elements only when scripting
 *   is enabled and motion is allowed (prefers-reduced-motion: no-preference), so there is no flash
 *   of content that then disappears. That pre-hidden state carries a CSS failsafe animation that
 *   shows everything after about 1.5 seconds unless this module takes over by adding "motion-ready"
 *   to <html>. Without JavaScript, under reduced motion, or without IntersectionObserver, nothing
 *   is hidden ("motion-off" cancels the pre-hidden state at once).
 * - Each element is revealed once, when it first enters the viewport, and then left alone; scrolling
 *   back never hides it again.
 * - Children of a [data-reveal-group] get a stagger index (--reveal-index, set through the CSSOM,
 *   which the CSP allows) so cards enter one after another. motion.css caps the total delay.
 * - Safety nets: keyboard focus inside a hidden element reveals it at once; printing reveals all;
 *   a project search or filter interaction reveals every project card, so filtered cards that are
 *   shown again are never left invisible; switching to reduced motion during a visit reveals all
 *   and stops the module.
 *
 * Only classList, dataset reads and style.setProperty are used; no content is created.
 */

const READY_CLASS = 'motion-ready';
const REVEALED_CLASS = 'is-revealed';
const RESULTS_CLASS = 'results-animate';
const OFF_CLASS = 'motion-off';
const MAX_STAGGER_INDEX = 8;
// Must stay below the failsafe delay in motion.css (1.5 s): after that, content is already shown.
const LATE_START_MS = 1300;

export function initReveal() {
  const root = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const targets = Array.from(document.querySelectorAll('[data-reveal]'));
  if (
    targets.length === 0 ||
    reducedMotion.matches ||
    !('IntersectionObserver' in window) ||
    performance.now() > LATE_START_MS
  ) {
    root.classList.add(OFF_CLASS); // Content simply stays (or becomes) visible.
    return;
  }

  // Stagger index within each group, in document order.
  for (const group of document.querySelectorAll('[data-reveal-group]')) {
    let index = 0;
    for (const child of group.querySelectorAll(':scope > [data-reveal]')) {
      child.style.setProperty('--reveal-index', String(Math.min(index, MAX_STAGGER_INDEX)));
      index += 1;
    }
  }

  const reveal = (element) => {
    element.classList.add(REVEALED_CLASS);
    observer.unobserve(element);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          reveal(entry.target);
        }
      }
    },
    // Reveal slightly before an element is fully in view, so reading is never delayed.
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );

  function revealAll() {
    for (const element of targets) {
      reveal(element);
    }
  }

  function stop() {
    revealAll();
    observer.disconnect();
    root.classList.remove(READY_CLASS);
    root.classList.add(OFF_CLASS);
  }

  try {
    for (const element of targets) {
      observer.observe(element);
    }
    // The module now owns the hidden state: the CSS failsafe is cancelled.
    root.classList.add(READY_CLASS);
  } catch (error) {
    stop();
    throw error;
  }

  // Focus must never land on invisible content.
  document.addEventListener('focusin', (event) => {
    const hidden = event.target instanceof Element ? event.target.closest(`[data-reveal]:not(.${REVEALED_CLASS})`) : null;
    if (hidden) {
      reveal(hidden);
    }
  });

  window.addEventListener('beforeprint', revealAll);

  // Search and filter results: once the visitor interacts, every card is revealed and cards that
  // reappear after filtering get a short entrance (motion.css) instead of the scroll reveal.
  const filter = document.querySelector('[data-component="project-filter"]');
  const list = document.querySelector('[data-project-list]');
  if (filter && list) {
    const activate = () => {
      for (const card of list.querySelectorAll('[data-reveal]')) {
        reveal(card);
      }
      list.classList.add(RESULTS_CLASS);
    };
    filter.addEventListener('input', activate, { once: true });
    filter.addEventListener('change', activate, { once: true });
    filter.addEventListener('click', activate, { once: true });
  }

  // A visitor who turns on reduced motion during the visit gets everything at once.
  reducedMotion.addEventListener('change', (event) => {
    if (event.matches) {
      stop();
    }
  });
}
