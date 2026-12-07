/*
 * Project title search, multi-select tag filter and year filter
 * (requirements.md FR-17 as revised by RC-09; architecture.md sections 22.11 and 23.12;
 * security.md section 8.5).
 *
 * The static project cards are the only data source. On start the module reads each card once,
 * from every project list on the page ([data-project-list]; v0.4A has two, technical case studies
 * and interactive applications, each inside a [data-project-group]):
 * its title tokens, its tags (technology list items and category labels) and the year from its
 * timeframe <time datetime>. One state { query, tags, year } drives one applyFilters(), which
 * every control calls.
 *
 * Title search (D-043): text is lower-cased and split into tokens at anything that is not a
 * letter or a digit, so punctuation and hyphens separate words ("AI-Assisted" -> "ai",
 * "assisted"). Each query term matches the beginning of a title word, whatever its length
 * ("a" matches "AWS" and "AI"; "fire" matches "Firewall"). There is no substring matching inside
 * words ("ai" does not match "contAIner"). Several terms must all match (AND).
 *
 * Tag filter: a disclosure button opens a panel of checkboxes, one per tag, generated from the
 * cards and ordered by how many projects carry the tag (most first), then alphabetically. The
 * order is computed once for the whole collection and never changes while filtering. Selected
 * tags combine with OR (a project needs any one of them); title search, tags and year combine
 * with AND. Selected tags also appear as removable chips.
 *
 * Safety: the query is only compared with String.prototype.startsWith and written back with
 * textContent. Tag labels come from the static cards and are written with textContent. The only
 * regular expressions are fixed literals; none is built from input. Nothing is stored, placed in
 * the URL or sent anywhere.
 *
 * Groups (v0.4A, architecture.md section 24): all lists share this one state, tag order and year
 * list, so tag counts cover every project. After each change a group whose cards are all hidden is
 * hidden too (heading included); the no-results message covers the whole page. Adding a card, or a
 * group with its own list, needs no change here.
 *
 * Unified results (owner refinement, architecture.md section 24.5): while the query is not blank or
 * any tag or year is selected, the [data-project-collections] wrapper gets .is-unified and CSS shows
 * every match in one grid, with a project-type label on each card. No card is moved in the DOM.
 * Clearing everything removes the class and restores the titled collections.
 *
 * Result motion (RC-10, slowed by RC-13): results still change at once; js/modules/results-motion.js
 * only animates around each change (enter, glide, fade-out copies of leaving cards) and does nothing
 * under reduced motion.
 */

import { createResultsMotion } from './results-motion.js';

const ALL_YEARS = 'all';
const TOKEN_SEPARATOR = /[^\p{L}\p{N}]+/u; // Fixed pattern: any run of non-letters and non-digits.
const ANNOUNCE_DELAY_MS = 400;
const MAX_QUERY_ECHO = 60;

export function tokenize(text) {
  return text.toLocaleLowerCase().split(TOKEN_SEPARATOR).filter(Boolean);
}

/** A term matches when some token starts with it (prefix matching for every term length). */
export function termMatches(term, tokens) {
  return tokens.some((token) => token.startsWith(term));
}

function normalizeLabel(text) {
  return text.replace(/\s+/g, ' ').trim();
}

function required(element, description) {
  if (!element) {
    throw new Error(`Project filter markup is missing: ${description}`);
  }
  return element;
}

function listWords(items) {
  if (items.length <= 1) {
    return items.join('');
  }
  return `${items.slice(0, -1).join(', ')} or ${items[items.length - 1]}`;
}

export function initProjectFilter() {
  const root = document.querySelector('[data-component="project-filter"]');
  if (!root) {
    return; // Only the Projects page has the search.
  }

  const lists = Array.from(document.querySelectorAll('[data-project-list]'));
  required(lists[0], 'project list');
  const groups = Array.from(document.querySelectorAll('[data-project-group]'));
  const collections = document.querySelector('[data-project-collections]');
  const input = required(root.querySelector('#project-search'), 'search field');
  const yearSelect = required(root.querySelector('[data-option="year"]'), 'year filter');
  const clearButton = required(root.querySelector('[data-action="clear-search"]'), 'clear-search button');
  const resetButton = required(root.querySelector('[data-action="reset-filters"]'), 'reset button');
  const status = required(root.querySelector('[data-filter-status]'), 'status region');
  const emptyMessage = required(document.querySelector('[data-filter-empty]'), 'no-results message');
  const picker = required(root.querySelector('[data-tag-picker]'), 'tag picker');
  const toggle = required(picker.querySelector('[data-tag-toggle]'), 'tag picker button');
  const toggleCount = required(picker.querySelector('[data-tag-toggle-count]'), 'tag picker count');
  const panel = required(picker.querySelector('[data-tag-panel]'), 'tag picker panel');
  const tagSearch = required(picker.querySelector('[data-tag-search]'), 'tag search field');
  const optionList = required(picker.querySelector('[data-tag-options]'), 'tag option list');
  const noTagMatch = required(picker.querySelector('[data-tag-none]'), 'no-tag message');
  const clearTagsButton = required(root.querySelector('[data-action="clear-tags"]'), 'clear-tags button');
  const chipList = required(root.querySelector('[data-tag-chips]'), 'selected tag list');

  // Read every card once.
  const tagInfo = new Map(); // key -> { label, count }
  const cards = lists.flatMap((list) => Array.from(list.querySelectorAll(':scope > .project-card')));
  const entries = cards.map((card) => {
    const title = card.querySelector('.card-title');
    const labels = [
      ...Array.from(card.querySelectorAll('.tag-list > li'), (item) => normalizeLabel(item.textContent)),
      ...Array.from(card.querySelectorAll('[data-category-label]'), (item) => normalizeLabel(item.textContent)),
    ].filter(Boolean);
    const tags = new Set();
    for (const label of labels) {
      const key = label.toLocaleLowerCase();
      if (tags.has(key)) {
        continue;
      }
      tags.add(key);
      const info = tagInfo.get(key) ?? { label, count: 0 };
      info.count += 1;
      tagInfo.set(key, info);
    }
    const time = card.querySelector('.project-timeframe time[datetime]');
    const yearMatch = time ? /^(\d{4})/.exec(time.getAttribute('datetime')) : null;
    if (!yearMatch) {
      console.warn('Project filter: a project card has no timeframe year; it is shown only under All years.');
    }
    return {
      card,
      titleTokens: tokenize(title ? title.textContent : ''),
      tags,
      year: yearMatch ? yearMatch[1] : null,
    };
  });
  const total = entries.length;

  // Year options: one per year that at least one project has, newest first.
  const years = Array.from(new Set(entries.map((entry) => entry.year).filter(Boolean))).sort().reverse();
  for (const year of years) {
    const option = document.createElement('option');
    option.value = year;
    option.textContent = year;
    yearSelect.append(option);
  }

  // Tag options: static order by project count (descending), then alphabetical.
  const collator = new Intl.Collator(undefined, { sensitivity: 'base' });
  const tagOrder = Array.from(tagInfo.entries())
    .sort(([, a], [, b]) => b.count - a.count || collator.compare(a.label, b.label))
    .map(([key]) => key);
  const checkboxes = new Map(); // key -> { input, item, tokens }
  tagOrder.forEach((key, index) => {
    const { label, count } = tagInfo.get(key);
    const item = document.createElement('li');
    item.className = 'tag-picker-item';
    const id = `project-tag-${index}`;
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.id = id;
    checkbox.value = key;
    checkbox.className = 'tag-picker-checkbox';
    const optionLabel = document.createElement('label');
    optionLabel.className = 'tag-picker-option';
    optionLabel.htmlFor = id;
    const name = document.createElement('span');
    name.className = 'tag-picker-name';
    name.textContent = label;
    const countBadge = document.createElement('span');
    countBadge.className = 'tag-picker-count';
    const countNumber = document.createElement('span');
    countNumber.setAttribute('aria-hidden', 'true');
    countNumber.textContent = String(count);
    const countText = document.createElement('span');
    countText.className = 'visually-hidden';
    countText.textContent = `, ${count} ${count === 1 ? 'project' : 'projects'}`;
    countBadge.append(countNumber, countText);
    optionLabel.append(name, countBadge);
    item.append(checkbox, optionLabel);
    optionList.append(item);
    checkboxes.set(key, { input: checkbox, item, tokens: tokenize(label) });
  });

  const state = { query: '', tags: new Set(), year: ALL_YEARS };
  const motion = createResultsMotion(
    entries.map((entry) => entry.card),
    collections ?? lists[0].parentElement,
  );
  let announceTimer = 0;

  function readControls() {
    state.query = input.value;
    state.tags = new Set(tagOrder.filter((key) => checkboxes.get(key).input.checked));
    state.year = years.includes(yearSelect.value) ? yearSelect.value : ALL_YEARS;
  }

  function selectedLabels() {
    return tagOrder.filter((key) => state.tags.has(key)).map((key) => tagInfo.get(key).label);
  }

  function statusText(visible) {
    const trimmed = normalizeLabel(state.query);
    if (!isFiltering()) {
      return `Showing all ${total} projects`;
    }
    let text = `Showing ${visible} of ${total} projects`;
    if (trimmed !== '') {
      const echo = trimmed.length > MAX_QUERY_ECHO ? `${trimmed.slice(0, MAX_QUERY_ECHO)}…` : trimmed;
      text += ` with titles matching “${echo}”`;
    }
    if (state.tags.size > 0) {
      text += `${trimmed !== '' ? ',' : ''} tagged ${listWords(selectedLabels())}`;
    }
    if (state.year !== ALL_YEARS) {
      text += ` from ${state.year}`;
    }
    return text;
  }

  function renderChips() {
    const chips = [];
    for (const key of tagOrder) {
      if (!state.tags.has(key)) {
        continue;
      }
      const item = document.createElement('li');
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'tag-chip';
      chip.dataset.tag = key;
      const text = document.createElement('span');
      text.textContent = tagInfo.get(key).label;
      const hint = document.createElement('span');
      hint.className = 'visually-hidden';
      hint.textContent = ' (remove tag)';
      const mark = document.createElement('span');
      mark.className = 'tag-chip-mark';
      mark.setAttribute('aria-hidden', 'true');
      mark.textContent = '×';
      chip.append(text, hint, mark);
      item.append(chip);
      chips.push(item);
    }
    chipList.replaceChildren(...chips);
    chipList.hidden = chips.length === 0;
    clearTagsButton.hidden = chips.length === 0;
    if (chips.length === 0) {
      toggleCount.replaceChildren();
    } else {
      const number = document.createElement('span');
      number.setAttribute('aria-hidden', 'true');
      number.textContent = String(chips.length);
      const spoken = document.createElement('span');
      spoken.className = 'visually-hidden';
      spoken.textContent = `, ${chips.length} selected`;
      toggleCount.replaceChildren(number, spoken);
    }
    toggleCount.hidden = chips.length === 0;
  }

  function isFiltering() {
    return normalizeLabel(state.query) !== '' || state.tags.size > 0 || state.year !== ALL_YEARS;
  }

  function applyFilters({ debounceAnnouncement = false } = {}) {
    const terms = tokenize(state.query);
    const before = motion.measure();
    // Browsing shows the titled collections; any active query, tag or year shows one unified grid.
    if (collections) {
      collections.classList.toggle('is-unified', isFiltering());
    }
    let visible = 0;
    for (const entry of entries) {
      const show =
        (state.year === ALL_YEARS || entry.year === state.year) &&
        (state.tags.size === 0 || Array.from(state.tags).some((key) => entry.tags.has(key))) &&
        terms.every((term) => termMatches(term, entry.titleTokens));
      entry.card.hidden = !show;
      if (show) {
        visible += 1;
      }
    }
    for (const group of groups) {
      group.hidden = !group.querySelector('.project-card:not([hidden])');
    }
    emptyMessage.hidden = visible !== 0;
    motion.play(before);
    renderChips();

    const text = statusText(visible);
    window.clearTimeout(announceTimer);
    if (debounceAnnouncement) {
      // Cards update at once; the count is announced when typing pauses (FR-17.6).
      announceTimer = window.setTimeout(() => {
        status.textContent = text;
      }, ANNOUNCE_DELAY_MS);
    } else {
      status.textContent = text;
    }
  }

  function update(options) {
    readControls();
    applyFilters(options);
  }

  // ---- Tag panel: disclosure open and close, tag search, keyboard movement ----

  function isOpen() {
    return toggle.getAttribute('aria-expanded') === 'true';
  }

  function setOpen(open, { returnFocus = false } = {}) {
    toggle.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
    if (open) {
      tagSearch.focus();
    } else if (returnFocus) {
      toggle.focus();
    }
  }

  function visibleCheckboxes() {
    return tagOrder.map((key) => checkboxes.get(key)).filter(({ item }) => !item.hidden).map(({ input: box }) => box);
  }

  function filterTagOptions() {
    const terms = tokenize(tagSearch.value);
    let shown = 0;
    for (const { item, tokens } of checkboxes.values()) {
      const match = terms.every((term) => termMatches(term, tokens));
      item.hidden = !match;
      if (match) {
        shown += 1;
      }
    }
    noTagMatch.hidden = shown !== 0;
  }

  toggle.addEventListener('click', () => setOpen(!isOpen()));

  panel.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      setOpen(false, { returnFocus: true });
      return;
    }
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') {
      return;
    }
    const boxes = visibleCheckboxes();
    if (boxes.length === 0) {
      return;
    }
    event.preventDefault();
    const index = boxes.indexOf(document.activeElement);
    if (index === -1) {
      (event.key === 'ArrowDown' ? boxes[0] : boxes[boxes.length - 1]).focus();
    } else if (event.key === 'ArrowDown') {
      boxes[Math.min(index + 1, boxes.length - 1)].focus();
    } else if (index === 0) {
      tagSearch.focus();
    } else {
      boxes[index - 1].focus();
    }
  });

  toggle.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      event.preventDefault();
      setOpen(false);
    }
  });

  // Close when focus or a click moves outside the picker.
  document.addEventListener('click', (event) => {
    if (isOpen() && event.target instanceof Node && !picker.contains(event.target)) {
      setOpen(false);
    }
  });
  picker.addEventListener('focusout', (event) => {
    if (isOpen() && event.relatedTarget instanceof Node && !picker.contains(event.relatedTarget)) {
      setOpen(false);
    }
  });

  tagSearch.addEventListener('input', filterTagOptions);
  // Enter in the tag search must not submit anything or toggle a hidden option.
  tagSearch.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
    }
  });
  optionList.addEventListener('change', () => update());

  chipList.addEventListener('click', (event) => {
    const chip = event.target instanceof Element ? event.target.closest('.tag-chip') : null;
    if (!chip || !checkboxes.has(chip.dataset.tag)) {
      return;
    }
    const chips = Array.from(chipList.querySelectorAll('.tag-chip'));
    const position = chips.indexOf(chip);
    checkboxes.get(chip.dataset.tag).input.checked = false;
    update();
    // Keep keyboard focus in the chip row: the next chip, else the previous, else the tag button.
    const remaining = Array.from(chipList.querySelectorAll('.tag-chip'));
    (remaining[Math.min(position, remaining.length - 1)] ?? toggle).focus();
  });

  clearTagsButton.addEventListener('click', () => {
    for (const { input: box } of checkboxes.values()) {
      box.checked = false;
    }
    update();
    toggle.focus();
  });

  // ---- Search field, year, clear and reset ----

  input.addEventListener('input', () => update({ debounceAnnouncement: true }));
  yearSelect.addEventListener('change', () => update());

  clearButton.addEventListener('click', () => {
    input.value = '';
    update();
    input.focus();
  });

  resetButton.addEventListener('click', () => {
    input.value = '';
    yearSelect.value = ALL_YEARS;
    tagSearch.value = '';
    filterTagOptions();
    for (const { input: box } of checkboxes.values()) {
      box.checked = false;
    }
    setOpen(false);
    update();
    input.focus();
  });

  // Values restored by the browser (for example after Back navigation) are applied too.
  update();
  root.hidden = false;
}
