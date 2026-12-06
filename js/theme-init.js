/*
 * Pre-paint theme initialization (architecture.md sections 6.1 and 14.3).
 *
 * Classic script loaded in <head> before the stylesheet, so an explicit Light or Dark
 * choice is applied before first paint. It reads one namespaced localStorage key and
 * sets one attribute; nothing else. System mode is represented by the absence of the
 * key: no attribute is set and the CSS follows the operating-system preference.
 * Any storage error (blocked site data, private modes) is ignored so the page always
 * renders with the CSS default.
 */
(function () {
  'use strict';
  try {
    var stored = window.localStorage.getItem('professional-portfolio:theme');
    if (stored === 'light' || stored === 'dark') {
      document.documentElement.setAttribute('data-theme', stored);
    }
  } catch (error) {
    // Storage unavailable: keep the operating-system preference applied by CSS.
  }
})();
