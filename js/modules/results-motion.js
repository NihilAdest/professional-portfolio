/*
 * Search and filter result motion (requirements.md FR-17.10, added by RC-10; architecture.md
 * section 23.16).
 *
 * project-filter.js updates the cards at once on every keystroke and change (no delay, no
 * loading state). This module only adds short visual feedback around that update:
 * - cards that appear fade and rise in, with a restrained stagger (at most 4 steps of 45 ms);
 * - cards that stay visible but move to another grid position glide there (FLIP: measure before,
 *   measure after, animate the difference back to zero).
 * Only transform and opacity are animated, on the inner article (not on the list item that carries
 * the scroll reveal), with the Web Animations API. Under prefers-reduced-motion: reduce, or where
 * the API is missing, it does nothing and the cards simply change.
 */

const ENTER_MS = 300;
const MOVE_MS = 280;
const STAGGER_MS = 45;
const MAX_STAGGER = 4;

export function createResultsMotion(cards) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const enabled = () => typeof Element.prototype.animate === 'function' && !reducedMotion.matches;
  const inner = (card) => card.firstElementChild || card;

  return {
    // Called just before the cards' hidden states change: records what was visible and where.
    measure() {
      if (!enabled()) {
        return null;
      }
      const before = new Map();
      for (const card of cards) {
        if (!card.hidden) {
          before.set(card, inner(card).getBoundingClientRect());
        }
      }
      return before;
    },

    // Called just after: animates entering cards and moved cards.
    play(before) {
      if (!before) {
        return;
      }
      let entering = 0;
      for (const card of cards) {
        if (card.hidden) {
          continue;
        }
        const element = inner(card);
        const previous = before.get(card);
        if (!previous) {
          const delay = Math.min(entering, MAX_STAGGER) * STAGGER_MS;
          entering += 1;
          element.animate(
            [
              { opacity: 0, transform: 'translate3d(0, 0.6rem, 0) scale(0.985)' },
              { opacity: 1, transform: 'none' },
            ],
            { duration: ENTER_MS, delay, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)', fill: 'backwards' },
          );
          continue;
        }
        const now = element.getBoundingClientRect();
        const dx = previous.left - now.left;
        const dy = previous.top - now.top;
        if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
          element.animate(
            [{ transform: `translate3d(${dx}px, ${dy}px, 0)` }, { transform: 'none' }],
            { duration: MOVE_MS, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)' },
          );
        }
      }
    },
  };
}
