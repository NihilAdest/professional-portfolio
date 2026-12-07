/*
 * ES module entry point (architecture.md sections 3.3, 6.3 and 23.4).
 *
 * Initializes each feature in isolation, so a failure in one does not stop the
 * others. Each feature reveals its own controls only after its handlers are attached;
 * if a feature fails, its controls stay hidden and all static content stays available.
 * The visual modules are decorative: if they fail, content stays visible and usable.
 */
import { initThemeSwitcher } from './modules/theme-toggle.js';
import { initProjectFilter } from './modules/project-filter.js';
import { initReveal } from './modules/reveal.js';
import { initExperienceShowcase } from './modules/experience-showcase.js';
import { initProjectCarousel } from './modules/project-carousel.js';
import { initAmbient } from './modules/ambient.js';

const features = [
  ['appearance control', initThemeSwitcher],
  ['project search and filter', initProjectFilter],
  ['scroll reveals', initReveal],
  ['experience highlights', initExperienceShowcase],
  ['featured projects carousel', initProjectCarousel],
  ['background animation', initAmbient],
];

for (const [name, init] of features) {
  try {
    init();
  } catch (error) {
    console.error(`Portfolio: the ${name} could not start.`, error);
  }
}
