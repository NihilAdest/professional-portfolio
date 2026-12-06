/*
 * Pre-paint theme initialization (architecture.md sections 14.3 and 23.2).
 *
 * Classic script loaded in <head> before the stylesheets, so a stored appearance choice is
 * applied before first paint. It reads one namespaced localStorage key and sets one attribute;
 * nothing else.
 *
 * Appearance model (v0.3, D-040):
 * - No stored value (first visit): no attribute is set and the CSS default, Twilight, applies.
 *   This is also what visitors without JavaScript, or with storage blocked, see.
 * - "twilight" or "sunset": an explicit theme choice.
 * - "system": an explicit choice to follow the operating-system light or dark setting.
 * - Legacy v0.2 values are read compatibly: "dark" means Twilight and "light" means Sunset.
 *   The appearance module rewrites them to the new names once it starts.
 * Anything else is ignored. Storage errors (blocked site data, private modes) are ignored so the
 * page always renders with the CSS default.
 */
(function () {
  'use strict';
  var LEGACY = { dark: 'twilight', light: 'sunset' };
  try {
    var stored = window.localStorage.getItem('professional-portfolio:theme');
    var mode = LEGACY[stored] || stored;
    if (mode === 'twilight' || mode === 'sunset' || mode === 'system') {
      document.documentElement.setAttribute('data-theme', mode);
    }
  } catch (error) {
    // Storage unavailable: keep the CSS default (Twilight).
  }
})();
