/*
 * Reversible scroll reveals: fallback only (architecture.md section 23.11, requirements.md FR-18).
 *
 * In browsers with CSS scroll-driven animations (animation-timeline: view()), motion.css does all
 * the work and this module returns at once: no script runs while scrolling.
 *
 * Elsewhere it toggles .is-revealed with an IntersectionObserver, in both directions:
 * - An element is revealed when it enters the viewport.
 * - It is hidden again only when it has left through the bottom edge (the visitor scrolled back
 *   up), so it can play again on the next pass. Leaving through the top changes nothing, so
 *   content is never hidden while it is on screen being read.
 * - Content is visible by default; motion.css pre-hides it only while scripts run, with a CSS
 *   failsafe that shows everything after 1.5 s unless this module takes over ("motion-ready").
 *   Under reduced motion or without IntersectionObserver, "motion-off" shows everything at once.
 * - Keyboard focus, printing, and turning on reduced motion during the visit all show content.
 *
 * Only classList and style.setProperty (CSSOM, allowed by the CSP) are used; no content is created.
 */

const READY_CLASS = 'motion-ready';
const REVEALED_CLASS = 'is-revealed';
const RESULTS_CLASS = 'results-animate';
const OFF_CLASS = 'motion-off';
// Must stay below the failsafe delay in motion.css (1.5 s): after that, content is already shown.
const LATE_START_MS = 1300;

function markResultsOnInteraction() {
  const filter = document.querySelector('[data-component="project-filter"]');
  const list = document.querySelector('[data-project-list]');
  if (!filter || !list) {
    return;
  }
  const activate = () => list.classList.add(RESULTS_CLASS);
  for (const type of ['input', 'change', 'click']) {
    filter.addEventListener(type, activate, { once: true });
  }
}

export function initReveal() {
  // Search results get a short entrance once the visitor filters, in every browser.
  markResultsOnInteraction();

  if (window.CSS && CSS.supports('animation-timeline: view()')) {
    return; // motion.css handles reveals with scroll-driven animations.
  }

  const root = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const targets = Array.from(document.querySelectorAll('[data-reveal]'));
  if (
    targets.length === 0 ||
    reducedMotion.matches ||
    !('IntersectionObserver' in window) ||
    performance.now() > LATE_START_MS
  ) {
    root.classList.add(OFF_CLASS);
    return;
  }

  for (const group of document.querySelectorAll('[data-reveal-group]')) {
    let index = 0;
    for (const child of group.querySelectorAll(':scope > [data-reveal]')) {
      child.style.setProperty('--reveal-index', String(index));
      index += 1;
    }
  }

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add(REVEALED_CLASS);
      } else if (entry.rootBounds && entry.boundingClientRect.top >= entry.rootBounds.bottom) {
        entry.target.classList.remove(REVEALED_CLASS); // Left through the bottom edge only.
      }
    }
  });

  function stop() {
    observer.disconnect();
    for (const element of targets) {
      element.classList.add(REVEALED_CLASS);
    }
    root.classList.remove(READY_CLASS);
    root.classList.add(OFF_CLASS);
  }

  try {
    for (const element of targets) {
      observer.observe(element);
    }
    root.classList.add(READY_CLASS);
  } catch (error) {
    stop();
    throw error;
  }

  window.addEventListener('beforeprint', () => {
    for (const element of targets) {
      element.classList.add(REVEALED_CLASS);
    }
  });
  reducedMotion.addEventListener('change', (event) => {
    if (event.matches) {
      stop();
    }
  });
}
