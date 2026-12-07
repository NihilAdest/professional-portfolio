/*
 * Search and filter result motion (requirements.md FR-17.15, added by RC-10 and revised by RC-13;
 * architecture.md sections 23.16 and 24.5).
 *
 * project-filter.js updates the cards at once on every keystroke and change (no delay, no
 * loading state). This module only animates around that update, FLIP style: measure() records
 * where every card is drawn just before the change and play() animates from there just after it.
 * - Entering cards fade and rise in (about 560 ms), with a restrained stagger (at most 4 steps).
 * - Cards that stay visible but move (for example when the two collections become one unified
 *   grid) glide to their new position (about 600 ms).
 * - Leaving cards are hidden at once (the result is immediate and correct for assistive
 *   technology); a decorative copy of each, aria-hidden and inert, fades out in its old position
 *   (about 500 ms) and is then removed.
 * Rapid typing: measure() reads the positions and opacities currently on screen, including those
 * of animations still running, then cancels every running animation and removes every fading
 * copy. play() starts each new animation from that on-screen state, so successive changes continue
 * smoothly instead of jumping, stacking or flickering, and only the newest result is ever animated
 * towards. A card that comes back while its copy is still fading continues from the copy.
 * Only transform and opacity are animated, on the inner article (never on the list item, which
 * carries the scroll reveal), with the Web Animations API. Under prefers-reduced-motion: reduce, or
 * where the API is missing, it does nothing and the cards simply change.
 */

const ENTER_MS = 560;
const MOVE_MS = 600;
const LEAVE_MS = 500;
const STAGGER_MS = 55;
const MAX_STAGGER = 4;
const EASE_OUT = 'cubic-bezier(0.22, 1, 0.36, 1)'; // Smooth deceleration for entering and moving.
const EASE_LEAVE = 'cubic-bezier(0.4, 0, 0.6, 1)'; // Gentle in-out for fading copies.

export function createResultsMotion(cards, overlayHost) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const supported = typeof Element.prototype.animate === 'function';
  const enabled = () => supported && !reducedMotion.matches;
  const inner = (card) => card.firstElementChild || card;
  const running = new Set(); // Animations started here that may still be running.
  const ghosts = new Map(); // card -> fading copy of a card that left.

  function track(animation) {
    running.add(animation);
    const forget = () => running.delete(animation);
    animation.addEventListener('finish', forget);
    animation.addEventListener('cancel', forget);
    return animation;
  }

  function opacityOf(element) {
    const value = Number.parseFloat(window.getComputedStyle(element).opacity);
    return Number.isFinite(value) ? value : 1;
  }

  function clearAll() {
    for (const animation of Array.from(running)) {
      animation.cancel();
    }
    running.clear();
    for (const ghost of ghosts.values()) {
      ghost.remove();
    }
    ghosts.clear();
  }

  // Decorative copy of a leaving card, placed exactly where the card was drawn.
  function makeGhost(card, rect, hostRect) {
    const copy = inner(card).cloneNode(true);
    copy.removeAttribute('id');
    copy.removeAttribute('aria-labelledby');
    for (const element of copy.querySelectorAll('[id]')) {
      element.removeAttribute('id');
    }
    copy.setAttribute('aria-hidden', 'true');
    copy.inert = true;
    copy.classList.add('result-ghost');
    copy.style.left = `${rect.left - hostRect.left}px`;
    copy.style.top = `${rect.top - hostRect.top}px`;
    copy.style.width = `${rect.width}px`;
    copy.style.height = `${rect.height}px`;
    overlayHost.append(copy);
    return copy;
  }

  return {
    // Called just before the cards' hidden states change: records what is on screen and where.
    measure() {
      if (!enabled()) {
        clearAll();
        return null;
      }
      const before = new Map(); // card -> { rect, opacity }
      for (const card of cards) {
        if (!card.hidden) {
          const element = inner(card);
          before.set(card, { rect: element.getBoundingClientRect(), opacity: opacityOf(element) });
        } else if (ghosts.has(card)) {
          const ghost = ghosts.get(card);
          before.set(card, { rect: ghost.getBoundingClientRect(), opacity: opacityOf(ghost), ghost: true });
        }
      }
      clearAll();
      return before;
    },

    // Called just after: animates entering, moving and leaving cards.
    play(before) {
      if (!before) {
        return;
      }
      const hostRect = overlayHost ? overlayHost.getBoundingClientRect() : null;
      let entering = 0;
      for (const card of cards) {
        const previous = before.get(card);
        if (card.hidden) {
          // Leaving: it was on screen (and not only as a fading copy) before this change.
          if (previous && !previous.ghost && previous.opacity > 0.02 && hostRect) {
            const ghost = makeGhost(card, previous.rect, hostRect);
            ghosts.set(card, ghost);
            const animation = track(
              ghost.animate(
                [
                  { opacity: previous.opacity, transform: 'none' },
                  { opacity: 0, transform: 'translate3d(0, 0.35rem, 0) scale(0.96)' },
                ],
                { duration: LEAVE_MS, easing: EASE_LEAVE, fill: 'forwards' },
              ),
            );
            animation.addEventListener('finish', () => {
              if (ghosts.get(card) === ghost) {
                ghosts.delete(card);
              }
              ghost.remove();
            });
          }
          continue;
        }
        const element = inner(card);
        if (!previous || (previous.ghost && previous.opacity <= 0.02)) {
          // Entering.
          const delay = Math.min(entering, MAX_STAGGER) * STAGGER_MS;
          entering += 1;
          track(
            element.animate(
              [
                { opacity: 0, transform: 'translate3d(0, 0.9rem, 0) scale(0.97)' },
                { opacity: 1, transform: 'none' },
              ],
              { duration: ENTER_MS, delay, easing: EASE_OUT, fill: 'backwards' },
            ),
          );
          continue;
        }
        // Staying (or returning while its copy was still visible): continue from where it is drawn.
        const now = element.getBoundingClientRect();
        const dx = previous.rect.left - now.left;
        const dy = previous.rect.top - now.top;
        const moved = Math.abs(dx) > 1 || Math.abs(dy) > 1;
        const faded = previous.opacity < 0.99;
        if (!moved && !faded) {
          continue;
        }
        const from = { transform: `translate3d(${dx}px, ${dy}px, 0)` };
        const to = { transform: 'none' };
        if (faded) {
          from.opacity = previous.opacity;
          to.opacity = 1;
        }
        track(element.animate([from, to], { duration: MOVE_MS, easing: EASE_OUT }));
      }
    },
  };
}
