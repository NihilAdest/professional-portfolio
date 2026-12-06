/*
 * Project title search with optional tag search and a year filter
 * (requirements.md FR-17 as revised by RC-07; architecture.md section 22.11; security.md section 8.5).
 *
 * The static project cards are the only data source. On start the module reads each card once
 * into tokens: title tokens, tag tokens (technologies and categories), and the year from the
 * card's timeframe <time datetime>. One state { query, includeTags, year } drives one
 * applyFilters(), which every control calls.
 *
 * Matching (D-037): text is lower-cased and split into tokens at anything that is not a letter
 * or a digit, so punctuation and hyphens separate words ("AI-Assisted" -> "ai", "assisted").
 * Every query term must match some searchable token. A term of one or two characters must equal
 * a whole token ("ai" matches "ai", not "contAIner"); a longer term may match the start of a
 * token ("fire" matches "firewall"). No substring matching inside words.
 *
 * Safety: the query is only compared with === and String.prototype.startsWith and only written
 * back with textContent. The single regular expression below is a fixed literal; none is built
 * from input. The query is not stored, placed in the URL or sent anywhere.
 */

const ALL_YEARS = 'all';
const TOKEN_SEPARATOR = /[^\p{L}\p{N}]+/u; // Fixed pattern: any run of non-letters and non-digits.
const SHORT_TERM_LENGTH = 2;
const ANNOUNCE_DELAY_MS = 400;
const MAX_QUERY_ECHO = 60;

export function tokenize(text) {
  return text.toLocaleLowerCase().split(TOKEN_SEPARATOR).filter(Boolean);
}

export function termMatches(term, tokens) {
  if (term.length <= SHORT_TERM_LENGTH) {
    return tokens.includes(term);
  }
  return tokens.some((token) => token.startsWith(term));
}

function textOf(root, selector) {
  return Array.from(root.querySelectorAll(selector), (element) => element.textContent).join(' ');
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
    return; // Only the Projects page has the search.
  }

  const list = required(document.querySelector('[data-project-list]'), 'project list');
  const input = required(root.querySelector('#project-search'), 'search field');
  const includeTags = required(root.querySelector('[data-option="include-tags"]'), 'Include tags checkbox');
  const yearSelect = required(root.querySelector('[data-option="year"]'), 'year filter');
  const clearButton = required(root.querySelector('[data-action="clear-search"]'), 'clear-search button');
  const resetButton = required(root.querySelector('[data-action="reset-filters"]'), 'reset button');
  const status = required(root.querySelector('[data-filter-status]'), 'status region');
  const emptyMessage = required(document.querySelector('[data-filter-empty]'), 'no-results message');

  // Read every card once. Titles are always searchable; tags only when Include tags is on.
  const entries = Array.from(list.querySelectorAll(':scope > .project-card')).map((card) => {
    const titleTokens = tokenize(textOf(card, '.card-title'));
    const tagTokens = tokenize(`${textOf(card, '.tag-list')} ${textOf(card, '[data-category-label]')}`);
    const time = card.querySelector('.project-timeframe time[datetime]');
    const yearMatch = time ? /^(\d{4})/.exec(time.getAttribute('datetime')) : null;
    if (!yearMatch) {
      console.warn('Project filter: a project card has no timeframe year; it is shown only under All years.');
    }
    return { card, titleTokens, titleAndTagTokens: titleTokens.concat(tagTokens), year: yearMatch ? yearMatch[1] : null };
  });
  const total = entries.length;

  // Derive one year option per year that at least one project has, newest first.
  const years = Array.from(new Set(entries.map((entry) => entry.year).filter(Boolean))).sort().reverse();
  for (const year of years) {
    const option = document.createElement('option');
    option.value = year;
    option.textContent = year;
    yearSelect.append(option);
  }

  const state = { query: '', includeTags: false, year: ALL_YEARS };
  let announceTimer = 0;

  function readControls() {
    state.query = input.value;
    state.includeTags = includeTags.checked;
    state.year = years.includes(yearSelect.value) ? yearSelect.value : ALL_YEARS;
  }

  function statusText(visible) {
    const trimmed = state.query.trim();
    if (trimmed === '' && state.year === ALL_YEARS) {
      return `Showing all ${total} projects`;
    }
    let text = `Showing ${visible} of ${total} projects`;
    if (trimmed !== '') {
      const echo = trimmed.length > MAX_QUERY_ECHO ? `${trimmed.slice(0, MAX_QUERY_ECHO)}…` : trimmed;
      text += ` matching “${echo}” in ${state.includeTags ? 'titles and tags' : 'titles'}`;
    }
    if (state.year !== ALL_YEARS) {
      text += ` from ${state.year}`;
    }
    return text;
  }

  function applyFilters({ debounceAnnouncement = false } = {}) {
    const terms = tokenize(state.query);
    let visible = 0;
    for (const entry of entries) {
      const tokens = state.includeTags ? entry.titleAndTagTokens : entry.titleTokens;
      const show =
        (state.year === ALL_YEARS || entry.year === state.year) &&
        terms.every((term) => termMatches(term, tokens));
      entry.card.hidden = !show;
      if (show) {
        visible += 1;
      }
    }
    emptyMessage.hidden = visible !== 0;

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

  input.addEventListener('input', () => {
    readControls();
    applyFilters({ debounceAnnouncement: true });
  });

  includeTags.addEventListener('change', () => {
    readControls();
    applyFilters();
  });

  yearSelect.addEventListener('change', () => {
    readControls();
    applyFilters();
  });

  clearButton.addEventListener('click', () => {
    input.value = '';
    readControls();
    applyFilters();
    input.focus();
  });

  resetButton.addEventListener('click', () => {
    input.value = '';
    includeTags.checked = false;
    yearSelect.value = ALL_YEARS;
    readControls();
    applyFilters();
    input.focus();
  });

  // Values restored by the browser (for example after Back navigation) are applied too.
  readControls();
  applyFilters();
  root.hidden = false;
}
