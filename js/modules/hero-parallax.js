/*
 * Scroll-responsive hero composition (architecture.md section 23.5).
 *
 * The Home hero artwork is built from three decorative layers (aria-hidden). While the hero is on
 * screen, this module writes one number, --hero-progress (0 at the top of the page, 1 when the hero
 * has scrolled away), to the hero element through the CSSOM. visuals.css turns it into small
 * translate and opacity offsets per layer, so the layers drift apart at different speeds.
 *
 * - Decorative only: nothing is read from or written to content, and the hero is fully usable
 *   without it (the layers simply stay at rest).
 * - It never moves the page or intercepts scrolling: it only listens to passive scroll events and
 *   batches work into one requestAnimationFrame callback.
 * - It runs only while the hero intersects the viewport (IntersectionObserver), and not at all under
 *   prefers-reduced-motion: reduce, including when that preference is turned on during a visit.
 * - No continuous animation: nothing moves unless the visitor scrolls.
 */

const PROPERTY = '--hero-progress';

export function initHeroParallax() {
  const hero = document.querySelector('[data-component="hero-parallax"]');
  if (!hero || !('IntersectionObserver' in window)) {
    return;
  }
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  let active = false;
  let enabled = false;

  function update() {
    frame = 0;
    const rect = hero.getBoundingClientRect();
    const progress = Math.min(Math.max(-rect.top / Math.max(rect.height, 1), 0), 1);
    hero.style.setProperty(PROPERTY, progress.toFixed(3));
  }

  function onScroll() {
    if (active && frame === 0) {
      frame = window.requestAnimationFrame(update);
    }
  }

  const observer = new IntersectionObserver((entries) => {
    active = entries[entries.length - 1].isIntersecting;
    if (active) {
      onScroll();
    }
  });

  function enable() {
    if (enabled) {
      return;
    }
    enabled = true;
    observer.observe(hero);
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
  }

  function disable() {
    if (!enabled) {
      return;
    }
    enabled = false;
    active = false;
    observer.disconnect();
    window.removeEventListener('scroll', onScroll);
    window.cancelAnimationFrame(frame);
    frame = 0;
    hero.style.removeProperty(PROPERTY);
  }

  reducedMotion.addEventListener('change', (event) => (event.matches ? disable() : enable()));
  if (!reducedMotion.matches) {
    enable();
  }
}
