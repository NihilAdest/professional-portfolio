/*
 * Project keyword search and category filter (requirements.md FR-06, FR-07, FR-15, FR-17;
 * architecture.md sections 13 and 22.9; security.md section 8.5).
 *
 * The static project cards are the only data source. On start the module reads each card
 * once, derives the category buttons from the categories written on the cards, and keeps
 * one shared state { category, query }. Every control calls the same applyFilters(), so the
 * search and the category filter never undo each other.
 *
 * Safety: the query is only compared with String.prototype.includes and only written back
 * to the page with textContent. No regular expression is built from it, it is never inserted
 * as HTML, and it is not stored, placed in the URL or sent anywhere.
 */

const ALL = 'all';
const SLUG_PATTERN = /^[a-z][a-z0-9-]*$/; // Fixed pattern for authored slugs; never built from input.
const ANNOUNCE_DELAY_MS = 400;
const MAX_QUERY_ECHO = 60;

function normalize(text) {
  return text.replace(/\s+/g, ' ').trim().toLocaleLowerCase();
}

function keywordsOf(query) {
  const normalized = normalize(query);
  return normalized === '' ? [] : normalized.split(' ');
}

function textOf(card, selector) {
  const element = card.querySelector(selector);
  return element ? element.textContent : '';
}

function required(element, description) {
  if (!element) {
    throw new Error(`Project filter markup is missing: ${description}`);
  }
  return element;
}

export function initProjectFilter() {
  const root = document.querySelector('[data-component="project-filter"]');
  if (!root) {
    return; // Only the Projects page has the filter.
  }

  const list = required(document.querySelector('[data-project-list]'), 'project list');
  const group = required(root.querySelector('[data-filter-group]'), 'category group');
  const allButton = required(group.querySelector(`button[data-filter="${ALL}"]`), 'All button');
  const input = required(root.querySelector('#project-search'), 'search field');
  const clearButton = required(root.querySelector('[data-action="clear-search"]'), 'clear-search button');
  const resetButton = required(root.querySelector('[data-action="reset-filters"]'), 'reset button');
  const status = required(root.querySelector('[data-filter-status]'), 'status region');
  const emptyMessage = required(document.querySelector('[data-filter-empty]'), 'no-results message');

  // Read every card once. Searchable text: title, summary, technologies and categories (FR-17.2).
  const categoryLabels = new Map(); // slug -> label, in order of first appearance
  const entries = Array.from(list.querySelectorAll(':scope > .project-card')).map((card) => {
    const slugs = (card.dataset.category || '').trim().split(/\s+/).filter(Boolean);
    for (const slug of slugs) {
      if (!SLUG_PATTERN.test(slug) || slug === ALL) {
        console.warn(`Project filter: invalid category slug "${slug}" on a project card.`);
        continue;
      }
      if (!categoryLabels.has(slug)) {
        const labelElement = card.querySelector(`[data-category-label="${slug}"]`);
        if (!labelElement) {
          console.warn(`Project filter: category "${slug}" has no visible label on its card.`);
        }
        categoryLabels.set(slug, labelElement ? labelElement.textContent.trim() : slug);
      }
    }
    const text = normalize(
      ['.card-title', '.project-summary', '.tag-list', '.project-categories']
        .map((selector) => textOf(card, selector))
        .join(' '),
    );
    return { card, slugs: new Set(slugs), text };
  });
  const total = entries.length;

  // Derive one button per category that at least one project uses (FR-06.2).
  for (const [slug, label] of categoryLabels) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'chip';
    button.dataset.filter = slug;
    button.setAttribute('aria-pressed', 'false');
    button.textContent = label;
    group.append(button);
  }
  const buttons = Array.from(group.querySelectorAll('button[data-filter]'));

  const state = { category: ALL, query: '' };
  let announceTimer = 0;

  function statusText(visible) {
    const trimmed = state.query.trim();
    if (state.category === ALL && trimmed === '') {
      return `Showing all ${total} projects`;
    }
    let text = `Showing ${visible} of ${total} projects`;
    if (trimmed !== '') {
      const echo = trimmed.length > MAX_QUERY_ECHO ? `${trimmed.slice(0, MAX_QUERY_ECHO)}…` : trimmed;
      text += ` matching “${echo}”`;
    }
    if (state.category !== ALL) {
      text += ` in ${categoryLabels.get(state.category)}`;
    }
    return text;
  }

  function announce(text) {
    window.clearTimeout(announceTimer);
    status.textContent = text;
  }

  function applyFilters({ debounceAnnouncement = false } = {}) {
    const keywords = keywordsOf(state.query);
    let visible = 0;
    for (const entry of entries) {
      const categoryMatches = state.category === ALL || entry.slugs.has(state.category);
      const queryMatches = keywords.every((keyword) => entry.text.includes(keyword));
      const show = categoryMatches && queryMatches;
      entry.card.hidden = !show;
      if (show) {
        visible += 1;
      }
    }
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.filter === state.category));
    }
    emptyMessage.hidden = visible !== 0;

    const text = statusText(visible);
    if (debounceAnnouncement) {
      // Cards update immediately; the count is written once typing pauses so a screen reader
      // is not interrupted on every keystroke (FR-17.6).
      window.clearTimeout(announceTimer);
      announceTimer = window.setTimeout(() => {
        status.textContent = text;
      }, ANNOUNCE_DELAY_MS);
    } else {
      announce(text);
    }
  }

  group.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-filter]');
    if (!button || !group.contains(button)) {
      return;
    }
    const category = button.dataset.filter;
    state.category = category === ALL || categoryLabels.has(category) ? category : ALL;
    applyFilters();
  });

  input.addEventListener('input', () => {
    state.query = input.value;
    applyFilters({ debounceAnnouncement: true });
  });

  clearButton.addEventListener('click', () => {
    input.value = '';
    state.query = '';
    applyFilters();
    input.focus();
  });

  resetButton.addEventListener('click', () => {
    input.value = '';
    state.query = '';
    state.category = ALL;
    applyFilters();
    input.focus();
  });

  // A value restored by the browser (for example after Back navigation) is applied too.
  state.query = input.value;
  allButton.setAttribute('aria-pressed', 'true');
  applyFilters();
  root.hidden = false;
}
