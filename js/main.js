/*
 * ES module entry point (architecture.md sections 3.3 and 6.3).
 *
 * Initializes each feature in isolation, so a failure in one does not stop the
 * others. Each feature reveals its own controls only after its handlers are attached;
 * if a feature fails, its controls stay hidden and all static content stays available.
 */
import { initThemeSwitcher } from './modules/theme-toggle.js';
import { initProjectFilter } from './modules/project-filter.js';

const features = [
  ['appearance control', initThemeSwitcher],
  ['project search and filter', initProjectFilter],
];

for (const [name, init] of features) {
  try {
    init();
  } catch (error) {
    console.error(`Portfolio: the ${name} could not start.`, error);
  }
}
