/*
 * Featured projects carousel on Home (owner request D-072; architecture.md section 24.8).
 *
 * Progressive enhancement: the markup lists all six project cards, so without JavaScript (or if
 * this module fails) Home shows them as the ordinary project grid and the chevron buttons stay
 * hidden. When the module starts it turns the list into one horizontal row inside a clipped
 * viewport; CSS shows three cards at desktop widths, two on tablets and one on phones.
 *
 * - The cards are never cloned or moved in the DOM, so each link exists once and the tab and
 *   reading order stay Linux Firewall … Snake. The visual position of each card is its CSS
 *   `order`; the carousel loops by changing which card comes first.
 * - Advancing slides the row left by exactly one card; when the slide ends, the card that left
 *   is given the last position and the offset returns to zero in the same frame, so the loop is
 *   seamless. Going back does the opposite before sliding right.
 * - Timing follows the Experience highlights (experience-showcase.js): one step every ROTATE_MS,
 *   always forward, paused while the pointer is over the carousel, while keyboard focus is inside
 *   it, while the page is hidden and while it is off screen; a manual step restarts the full
 *   interval. Under prefers-reduced-motion: reduce nothing advances on its own and the buttons and
 *   swipes change the cards without sliding.
 * - Previous and Next move exactly one card. On touch screens a horizontal swipe does the same;
 *   vertical scrolling is left to the browser (touch-action: pan-y).
 * - Keyboard focus reaching a card that is outside the visible window shows that card at once,
 *   so focus is never on something invisible. Automatic steps are never announced; manual steps
 *   announce the visible project titles through a polite status message.
 * - Nothing here moves focus or scrolls the window.
 *
 * Only classList, textContent, hidden and style.setProperty (CSSOM, allowed by the CSP) are used.
 */

const ROTATE_MS = 5500; // Same interval as the Experience highlights.
const SWIPE_MIN_PX = 40;

export function initProjectCarousel() {
  const root = document.querySelector('[data-component="project-carousel"]');
  if (!root) {
    return;
  }
  const track = root.querySelector('[data-carousel-track]');
  const viewport = root.querySelector('[data-carousel-viewport]');
  const prevButton = root.querySelector('[data-carousel-prev]');
  const nextButton = root.querySelector('[data-carousel-next]');
  const status = root.querySelector('[data-carousel-status]');
  const items = track ? Array.from(track.querySelectorAll(':scope > [data-carousel-item]')) : [];
  if (!track || !viewport || !prevButton || !nextButton || items.length < 2) {
    return; // Leave the static grid in place.
  }

  const count = items.length;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const listFormat = 'ListFormat' in Intl ? new Intl.ListFormat('en', { type: 'conjunction' }) : null;
  let start = 0; // Index of the card in the first visible position.
  let timer = 0;
  let settleTimer = 0;
  let pending = null; // Finishes the slide in progress.
  let hovered = false;
  let focused = false;
  let onScreen = true;

  const mod = (value) => ((value % count) + count) % count;

  function perView() {
    const value = Number.parseInt(getComputedStyle(root).getPropertyValue('--carousel-per-view'), 10);
    return Number.isFinite(value) && value > 0 ? Math.min(value, count) : 1;
  }

  function applyOrder() {
    items.forEach((item, index) => item.style.setProperty('--carousel-order', String(mod(index - start))));
  }

  function setShift(value) {
    track.style.setProperty('--carousel-shift', String(value));
  }

  // Applies a change without a transition (one forced style flush per step at most).
  function instantly(change) {
    track.classList.add('is-instant');
    change();
    void track.offsetWidth;
    track.classList.remove('is-instant');
  }

  function settle() {
    window.clearTimeout(settleTimer);
    settleTimer = 0;
    if (pending) {
      const finish = pending;
      pending = null;
      instantly(finish);
    }
  }

  function announce() {
    if (!status) {
      return;
    }
    const titles = [];
    for (let offset = 0; offset < perView(); offset += 1) {
      const title = items[mod(start + offset)].querySelector('.card-title');
      if (title) {
        titles.push(title.textContent.trim());
      }
    }
    status.textContent = `Showing ${listFormat ? listFormat.format(titles) : titles.join(', ')}.`;
  }

  function step(direction, { manual = false } = {}) {
    settle();
    const animate = !reducedMotion.matches;
    if (!animate) {
      start = mod(start + direction);
      applyOrder();
    } else if (direction > 0) {
      setShift(-1);
      pending = () => {
        start = mod(start + 1);
        applyOrder();
        setShift(0);
      };
    } else {
      instantly(() => {
        start = mod(start - 1);
        applyOrder();
        setShift(-1);
      });
      setShift(0);
      pending = () => {};
    }
    if (pending) {
      // transitionend normally finishes the step; the timer is a fallback (hidden tabs, etc.).
      const duration = Number.parseFloat(getComputedStyle(track).transitionDuration) || 0;
      settleTimer = window.setTimeout(settle, duration * 1000 + 80);
    }
    if (manual) {
      announce();
    }
    schedule();
  }

  // Shows a card at once if it is outside the visible window (keyboard focus).
  function reveal(index) {
    settle();
    const visible = perView();
    if (mod(index - start) >= visible) {
      start = mod(index - visible + 1);
      instantly(applyOrder);
    }
  }

  function canRotate() {
    return !hovered && !focused && onScreen && !document.hidden && !reducedMotion.matches;
  }

  function schedule() {
    window.clearTimeout(timer);
    timer = 0;
    root.classList.toggle('is-rotating', canRotate());
    if (canRotate()) {
      timer = window.setTimeout(() => step(1), ROTATE_MS);
    }
  }

  track.addEventListener('transitionend', (event) => {
    if (event.target === track && event.propertyName === 'transform') {
      settle();
    }
  });

  prevButton.addEventListener('click', () => step(-1, { manual: true }));
  nextButton.addEventListener('click', () => step(1, { manual: true }));

  root.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'touch') {
      hovered = true;
      schedule();
    }
  });
  root.addEventListener('pointerleave', () => {
    hovered = false;
    schedule();
  });

  // Keyboard focus pauses rotation. A button focused by a mouse click (not :focus-visible) does
  // not, so clicking Next and moving the pointer away lets the carousel resume.
  root.addEventListener('focusin', (event) => {
    const target = event.target;
    const card = items.findIndex((item) => item.contains(target));
    if (card !== -1) {
      reveal(card);
    }
    focused = card !== -1 || (target instanceof Element && target.matches(':focus-visible'));
    schedule();
  });
  root.addEventListener('focusout', (event) => {
    if (!(event.relatedTarget instanceof Node) || !root.contains(event.relatedTarget)) {
      focused = false;
      schedule();
    }
  });

  // Touch swipe: a mostly horizontal movement of at least SWIPE_MIN_PX moves one card.
  let swipe = null;
  let suppressClick = false;
  viewport.addEventListener('pointerdown', (event) => {
    swipe = event.pointerType === 'touch' && event.isPrimary ? { x: event.clientX, y: event.clientY } : null;
  });
  viewport.addEventListener('pointercancel', () => {
    swipe = null;
  });
  viewport.addEventListener('pointerup', (event) => {
    if (!swipe) {
      return;
    }
    const dx = event.clientX - swipe.x;
    const dy = event.clientY - swipe.y;
    swipe = null;
    if (Math.abs(dx) >= SWIPE_MIN_PX && Math.abs(dx) > Math.abs(dy) * 1.5) {
      suppressClick = true;
      window.setTimeout(() => {
        suppressClick = false;
      }, 400);
      step(dx < 0 ? 1 : -1, { manual: true });
    }
  });
  viewport.addEventListener(
    'click',
    (event) => {
      if (suppressClick) {
        event.preventDefault();
        event.stopPropagation();
        suppressClick = false;
      }
    },
    true,
  );

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      settle();
    }
    schedule();
  });
  reducedMotion.addEventListener('change', () => {
    settle();
    schedule();
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      onScreen = entries[entries.length - 1].isIntersecting;
      schedule();
    }).observe(root);
  }

  applyOrder();
  setShift(0);
  root.classList.add('is-enhanced');
  prevButton.hidden = false;
  nextButton.hidden = false;
  schedule();
}
