/*
 * Appearance control: Twilight, Sunset and System
 * (architecture.md sections 14 and 23.2, requirements.md FR-08 and FR-09 as revised by RC-08, D-040).
 *
 * - No stored preference: Twilight, the default for first-time visitors. <html> has no data-theme
 *   attribute and the CSS default applies, exactly as it does without JavaScript.
 * - Twilight or Sunset: sets data-theme on <html> and stores the choice under one namespaced key.
 * - System: sets data-theme="system" and stores "system", so the CSS follows the operating-system
 *   light or dark setting (Sunset for light, Twilight for dark) and keeps following it live.
 *   Because "system" is stored, an explicit System choice is distinguishable from no choice.
 * - Legacy v0.2 values are migrated once: "dark" becomes "twilight" and "light" becomes "sunset".
 * - Every storage access is wrapped in try/catch. If storage is blocked, the choice still applies
 *   to the current page view and nothing is reported as an error (FR-09.2).
 * - Only the strings "twilight", "sunset" and "system" are ever stored; stored input is validated
 *   against that list before use (security.md SC-05).
 * - The control is revealed only after its handler is attached; without JavaScript it stays hidden.
 */

export const STORAGE_KEY = 'professional-portfolio:theme';
const MODES = new Set(['twilight', 'sunset', 'system']);
const LEGACY_MODES = new Map([
  ['dark', 'twilight'],
  ['light', 'sunset'],
]);
const DEFAULT_MODE = 'twilight';

/** Returns { mode, raw }: mode is a valid mode or null when nothing usable is stored. */
function readStored() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (MODES.has(raw)) {
      return { mode: raw, raw };
    }
    if (LEGACY_MODES.has(raw)) {
      return { mode: LEGACY_MODES.get(raw), raw };
    }
    return { mode: null, raw };
  } catch {
    return { mode: null, raw: null };
  }
}

function writeStored(mode) {
  try {
    window.localStorage.setItem(STORAGE_KEY, mode);
  } catch {
    // Storage unavailable: the choice applies to this page view only (FR-09.2).
  }
}

/** mode null means "no explicit preference": the CSS default (Twilight) applies. */
function applyMode(mode) {
  const root = document.documentElement;
  if (mode === null) {
    root.removeAttribute('data-theme');
  } else {
    root.setAttribute('data-theme', mode);
  }
}

export function initThemeSwitcher() {
  const group = document.querySelector('[data-component="theme-switcher"]');
  if (!group) {
    return;
  }
  const buttons = Array.from(group.querySelectorAll('button[data-theme-option]'));
  if (buttons.length === 0) {
    return;
  }
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function render(mode) {
    const pressed = mode ?? DEFAULT_MODE;
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.themeOption === pressed));
    }
  }

  function setMode(mode, { persist, animate }) {
    if (persist && mode !== null) {
      writeStored(mode);
    }
    const update = () => {
      applyMode(mode);
      render(mode);
    };
    // A deliberate change crossfades through the View Transitions API (motion.css sets its timing):
    // one snapshot, then a compositor crossfade. A new click during a crossfade simply finishes the
    // previous one and starts again, so rapid switching is safe. Without support, under reduced
    // motion, or on page load, the change is instant.
    if (animate && !reducedMotion.matches && typeof document.startViewTransition === 'function') {
      try {
        document.startViewTransition(update);
        return;
      } catch {
        // Fall through to an instant change.
      }
    }
    update();
  }

  group.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-theme-option]');
    if (!button || !group.contains(button)) {
      return;
    }
    const mode = button.dataset.themeOption;
    if (MODES.has(mode)) {
      setMode(mode, { persist: true, animate: true });
    }
  });

  // Keep other open tabs of the site in step when the choice changes in one of them.
  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      setMode(readStored().mode, { persist: false, animate: true });
    }
  });

  // theme-init.js has normally applied the stored mode already; read storage again in case it did not run.
  const stored = readStored();
  if (stored.mode !== null && stored.raw !== stored.mode) {
    writeStored(stored.mode); // One-time migration of a legacy "dark" or "light" value.
  }
  setMode(stored.mode, { persist: false, animate: false });
  group.hidden = false;
}
