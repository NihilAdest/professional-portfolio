/*
 * Rotating experience highlights on Home (requirements.md FR-19 as revised by RC-10;
 * architecture.md sections 23.13 and 23.16).
 *
 * Progressive enhancement: the markup lists every highlight in full, and each highlight card is
 * one link to the Experience page, so without JavaScript (or if this module fails) visitors see
 * and can open all of them. When the module starts, it stacks the slides in one grid cell (the
 * cell takes the height of the tallest slide, so the page never jumps) and shows one at a time.
 * There are no visible controls (owner direction, Iteration 3): no Previous/Next, no pause button
 * and no position indicator; the "View full experience" link stays below.
 *
 * - Automatic rotation every ROTATE_MS, always forward, with a short slide and crossfade
 *   (css/motion.css). It pauses while the pointer is over the showcase, while keyboard focus is
 *   inside it, while the page is hidden and while the showcase is off screen. Under
 *   prefers-reduced-motion: reduce it does not rotate: the first highlight stays as a static
 *   preview, and the other is still reachable (below).
 * - Every highlight stays in the accessibility tree and in the tab order: the hidden slide is only
 *   transparent and ignores the pointer. When keyboard focus reaches a hidden slide's link, that
 *   slide is shown at once, so focus is never on something invisible. Automatic changes are never
 *   announced (nothing is live), and screen reader users read both highlights in order.
 * - Nothing here moves focus or scrolls the window.
 *
 * Only classList and style.setProperty (CSSOM, allowed by the CSP) are used.
 */

const ROTATE_MS = 5500;
const OFFSET = '2.5rem';

export function initExperienceShowcase() {
  const root = document.querySelector('[data-component="experience-showcase"]');
  if (!root) {
    return;
  }
  const slides = Array.from(root.querySelectorAll('[data-showcase-slide]'));
  if (slides.length < 2) {
    return; // Leave the full static list in place.
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let timer = 0;
  let hovered = false;
  let focused = false;
  let onScreen = true;

  function render(previous, animate) {
    if (previous !== undefined && animate) {
      // Place the incoming slide on the right (no transition for that jump) and send the outgoing
      // slide to the left. One forced style flush every few seconds at most.
      const incoming = slides[current];
      incoming.classList.add('is-instant');
      incoming.style.setProperty('--slide-offset', OFFSET);
      void incoming.offsetWidth;
      incoming.classList.remove('is-instant');
      slides[previous].style.setProperty('--slide-offset', `-${OFFSET}`);
    }
    const instant = previous !== undefined && !animate;
    slides.forEach((slide, index) => {
      if (instant) {
        slide.classList.add('is-instant');
      }
      slide.classList.toggle('is-active', index === current);
    });
    if (instant) {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => slides.forEach((slide) => slide.classList.remove('is-instant')));
      });
    }
  }

  function show(index, { animate = true } = {}) {
    const next = (index + slides.length) % slides.length;
    if (next === current) {
      return;
    }
    const previous = current;
    current = next;
    render(previous, animate && !reducedMotion.matches);
    schedule();
  }

  function canRotate() {
    return !hovered && !focused && onScreen && !document.hidden && !reducedMotion.matches;
  }

  function schedule() {
    window.clearTimeout(timer);
    timer = 0;
    root.classList.toggle('is-rotating', canRotate());
    if (canRotate()) {
      timer = window.setTimeout(() => show(current + 1), ROTATE_MS);
    }
  }

  root.addEventListener('pointerenter', () => {
    hovered = true;
    schedule();
  });
  root.addEventListener('pointerleave', () => {
    hovered = false;
    schedule();
  });
  root.addEventListener('focusin', (event) => {
    focused = true;
    // Keyboard focus on a hidden highlight shows it at once (no slide), so focus stays visible.
    const slide = slides.findIndex((item) => item.contains(event.target));
    if (slide !== -1 && slide !== current) {
      show(slide, { animate: false });
    }
    schedule();
  });
  root.addEventListener('focusout', (event) => {
    if (!(event.relatedTarget instanceof Node) || !root.contains(event.relatedTarget)) {
      focused = false;
      schedule();
    }
  });
  document.addEventListener('visibilitychange', schedule);
  reducedMotion.addEventListener('change', schedule);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      onScreen = entries[entries.length - 1].isIntersecting;
      schedule();
    }).observe(root);
  }

  root.classList.add('is-enhanced');
  render();
  schedule();
}
