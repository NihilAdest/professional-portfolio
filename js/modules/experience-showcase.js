/*
 * Rotating experience highlights on Home (requirements.md FR-19; architecture.md section 23.13).
 *
 * Progressive enhancement: the markup lists every highlight in full, so without JavaScript (or if
 * this module fails) visitors see all of them. When the module starts, it stacks the slides in one
 * grid cell (the cell takes the height of the tallest slide, so the page never jumps), shows one at
 * a time and reveals the controls: Previous, Next, one indicator button per highlight, and
 * Pause/Resume.
 *
 * - Automatic rotation every ROTATE_MS. It pauses while the pointer is over the showcase, while
 *   keyboard focus is inside it, while the page is hidden, while the showcase is off screen, and
 *   whenever the visitor presses Pause (until they press Resume). Under prefers-reduced-motion:
 *   reduce it does not rotate automatically at all and changes are instant.
 * - Inactive slides are inert and hidden from assistive technology. The track is announced politely
 *   only after a visitor changes the slide by hand (aria-live off while rotating automatically, as
 *   in the WAI-ARIA carousel pattern), so automatic changes are never read out.
 * - Nothing here moves focus to a slide or scrolls the window.
 *
 * Only classList, attributes, textContent, createElement and style.setProperty (CSSOM, allowed by
 * the CSP) are used.
 */

const ROTATE_MS = 6000;

export function initExperienceShowcase() {
  const root = document.querySelector('[data-component="experience-showcase"]');
  if (!root) {
    return;
  }
  const track = root.querySelector('[data-showcase-track]');
  const slides = Array.from(root.querySelectorAll('[data-showcase-slide]'));
  const controls = root.querySelector('[data-showcase-controls]');
  const dotList = root.querySelector('[data-showcase-dots]');
  const pauseButton = root.querySelector('[data-showcase-action="pause"]');
  const pauseLabel = root.querySelector('[data-showcase-pause-label]');
  const position = root.querySelector('[data-showcase-position]');
  if (!track || slides.length < 2 || !controls || !dotList || !pauseButton || !pauseLabel || !position) {
    return; // Leave the full static list in place.
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let timer = 0;
  let userPaused = false;
  let hovered = false;
  let focused = false;
  let onScreen = true;

  const dots = slides.map((slide, index) => {
    const title = slide.querySelector('.card-title');
    const item = document.createElement('li');
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'showcase-dot';
    const label = document.createElement('span');
    label.className = 'visually-hidden';
    label.textContent = `Highlight ${index + 1} of ${slides.length}${title ? `: ${title.textContent.trim()}` : ''}`;
    dot.append(label);
    dot.addEventListener('click', () => show(index, { manual: true }));
    item.append(dot);
    dotList.append(item);
    return dot;
  });

  const OFFSET = '2.5rem';

  function render(direction, previous) {
    const forward = direction === 'forward';
    if (previous !== undefined && !reducedMotion.matches) {
      // Place the incoming slide on the side it enters from (no transition for that jump), and
      // send the outgoing slide the other way. One forced style flush every few seconds at most.
      const incoming = slides[current];
      incoming.classList.add('is-instant');
      incoming.style.setProperty('--slide-offset', forward ? OFFSET : `-${OFFSET}`);
      void incoming.offsetWidth;
      incoming.classList.remove('is-instant');
      slides[previous].style.setProperty('--slide-offset', forward ? `-${OFFSET}` : OFFSET);
    }
    slides.forEach((slide, index) => {
      const active = index === current;
      slide.classList.toggle('is-active', active);
      slide.inert = !active;
      if (active) {
        slide.removeAttribute('aria-hidden');
      } else {
        slide.setAttribute('aria-hidden', 'true');
      }
    });
    dots.forEach((dot, index) => {
      if (index === current) {
        dot.setAttribute('aria-current', 'true');
      } else {
        dot.removeAttribute('aria-current');
      }
    });
    position.textContent = `${current + 1} / ${slides.length}`;
  }

  function show(index, { manual = false, direction } = {}) {
    const next = (index + slides.length) % slides.length;
    if (next === current) {
      return;
    }
    const dir = direction ?? (next > current ? 'forward' : 'backward');
    const previous = current;
    current = next;
    track.setAttribute('aria-live', manual ? 'polite' : 'off');
    render(dir, previous);
    schedule();
  }

  function canRotate() {
    return !userPaused && !hovered && !focused && onScreen && !document.hidden && !reducedMotion.matches;
  }

  function schedule() {
    window.clearTimeout(timer);
    timer = 0;
    root.classList.toggle('is-rotating', canRotate());
    if (canRotate()) {
      timer = window.setTimeout(() => show(current + 1, { direction: 'forward' }), ROTATE_MS);
    }
  }

  function renderPause() {
    pauseButton.classList.toggle('is-paused', userPaused);
    pauseLabel.textContent = userPaused ? 'Resume automatic rotation' : 'Pause automatic rotation';
  }

  root.addEventListener('click', (event) => {
    const button = event.target instanceof Element ? event.target.closest('[data-showcase-action]') : null;
    if (!button) {
      return;
    }
    const action = button.dataset.showcaseAction;
    if (action === 'previous') {
      show(current - 1, { manual: true, direction: 'backward' });
    } else if (action === 'next') {
      show(current + 1, { manual: true, direction: 'forward' });
    } else if (action === 'pause') {
      userPaused = !userPaused;
      renderPause();
      schedule();
    }
  });

  root.addEventListener('pointerenter', () => {
    hovered = true;
    schedule();
  });
  root.addEventListener('pointerleave', () => {
    hovered = false;
    schedule();
  });
  root.addEventListener('focusin', () => {
    focused = true;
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

  track.setAttribute('aria-live', 'off');
  root.classList.add('is-enhanced');
  render('forward');
  renderPause();
  controls.hidden = false;
  schedule();
}
