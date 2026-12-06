/*
 * Appearance control: Light, Dark and System (architecture.md section 14, requirements.md FR-08, FR-09).
 *
 * - Light or Dark: sets data-theme on <html> and stores the choice under one namespaced key.
 * - System: removes the attribute and the stored key, so the CSS follows the operating-system
 *   preference (prefers-color-scheme) and keeps following it when the system setting changes.
 * - Every storage access is wrapped in try/catch. If storage is blocked, the choice still applies
 *   to the current page view and nothing is reported as an error.
 * - Only the strings "light" and "dark" are ever stored or accepted (security.md SC-05).
 * - The control is revealed only after its handler is attached; without JavaScript it stays hidden
 *   and the CSS default (operating-system preference) applies.
 */

const STORAGE_KEY = 'professional-portfolio:theme';
const EXPLICIT_THEMES = new Set(['light', 'dark']);
const MODES = new Set(['light', 'dark', 'system']);

function readStoredTheme() {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return EXPLICIT_THEMES.has(value) ? value : null;
  } catch {
    return null;
  }
}

function writeStoredTheme(theme) {
  try {
    if (theme === null) {
      window.localStorage.removeItem(STORAGE_KEY);
    } else {
      window.localStorage.setItem(STORAGE_KEY, theme);
    }
  } catch {
    // Storage unavailable: the choice applies to this page view only (FR-09.2).
  }
}

function applyTheme(theme) {
  const root = document.documentElement;
  if (theme === null) {
    root.removeAttribute('data-theme');
  } else {
    root.setAttribute('data-theme', theme);
  }
}

function currentMode() {
  // theme-init.js has already applied a stored choice; fall back to storage if it did not run.
  const attribute = document.documentElement.getAttribute('data-theme');
  if (EXPLICIT_THEMES.has(attribute)) {
    return attribute;
  }
  return readStoredTheme() ?? 'system';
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

  function render(mode) {
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.themeOption === mode));
    }
  }

  function setMode(mode, { persist }) {
    const theme = mode === 'system' ? null : mode;
    applyTheme(theme);
    if (persist) {
      writeStoredTheme(theme);
    }
    render(mode);
  }

  group.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-theme-option]');
    if (!button || !group.contains(button)) {
      return;
    }
    const mode = button.dataset.themeOption;
    if (MODES.has(mode)) {
      setMode(mode, { persist: true });
    }
  });

  // Keep other open tabs of the site in step when the choice changes in one of them.
  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      setMode(readStoredTheme() ?? 'system', { persist: false });
    }
  });

  const initial = currentMode();
  applyTheme(initial === 'system' ? null : initial);
  render(initial);
  group.hidden = false;
}
