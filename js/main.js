/*
 * ES module entry point (architecture.md sections 3.3, 6.3 and 23.4).
 *
 * Initializes each feature in isolation, so a failure in one does not stop the
 * others. Each feature reveals its own controls only after its handlers are attached;
 * if a feature fails, its controls stay hidden and all static content stays available.
 * The two visual modules (reveal, hero parallax) are decorative: if they fail, content
 * stays visible (see reveal.js for the safety nets).
 */
import { initThemeSwitcher } from './modules/theme-toggle.js';
import { initProjectFilter } from './modules/project-filter.js';
import { initReveal } from './modules/reveal.js';
import { initHeroParallax } from './modules/hero-parallax.js';

const features = [
  ['appearance control', initThemeSwitcher],
  ['project search and filter', initProjectFilter],
  ['scroll reveals', initReveal],
  ['hero parallax', initHeroParallax],
];

for (const [name, init] of features) {
  try {
    init();
  } catch (error) {
    console.error(`Portfolio: the ${name} could not start.`, error);
  }
}
