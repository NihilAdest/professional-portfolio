// =====================================================
// storage.js — shared by every page.
// Loads and saves the app's data in localStorage, and applies the color theme.
// It is loaded in the <head> so the theme is set before the page is drawn
// (this avoids a flash of the wrong colors).
//
// Portfolio integration (v0.4A, decisions.md D-059):
// - The data lives under the namespaced key below instead of "pomodoro-data", so it cannot
//   collide with the portfolio's theme key or another app on the same origin. Namespacing
//   prevents accidental collisions only; it is not a security boundary.
// - Saved data from the original "pomodoro-data" key is imported once (read only; the old key
//   is left untouched).
// - Everything read from storage is validated and anything malformed falls back to a default,
//   so corrupted or edited data cannot break the pages.
// =====================================================

const STORAGE_KEY = "professional-portfolio:pomodoro:v1";
const LEGACY_STORAGE_KEY = "pomodoro-data";

const MAX_FOCUS_MINUTES = 120;
const MAX_BREAK_MINUTES = 60;
const DAY_KEY_PATTERN = /^\d{4}-\d{2}-\d{2}$/; // fixed pattern, applied only to stored day keys

// Read the raw saved object (new key first, then the original key once). Never throws.
function readSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw !== null) return JSON.parse(raw);
    const legacy = localStorage.getItem(LEGACY_STORAGE_KEY);
    return legacy === null ? null : JSON.parse(legacy);
  } catch (error) {
    return null; // storage blocked or broken data: start fresh
  }
}

function isPlainObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isTimestamp(value) {
  return typeof value === "number" && Number.isFinite(value) && value > 0;
}

function wholeMinutes(value, max, fallback) {
  return Number.isInteger(value) && value >= 1 && value <= max ? value : fallback;
}

function cleanTasks(list) {
  if (!Array.isArray(list)) return [];
  return list.filter(function (task) {
    return isPlainObject(task) && Number.isFinite(task.id) &&
      typeof task.text === "string" && task.text.trim() !== "";
  }).map(function (task) {
    const done = task.done === true;
    return {
      id: task.id,
      text: task.text,
      done: done,
      completedAt: done && isTimestamp(task.completedAt) ? task.completedAt : null,
    };
  });
}

function cleanArchive(list) {
  if (!Array.isArray(list)) return [];
  return list.filter(function (task) {
    return isPlainObject(task) && Number.isFinite(task.id) &&
      typeof task.text === "string" && task.text.trim() !== "" && isTimestamp(task.completedAt);
  }).map(function (task) {
    return { id: task.id, text: task.text, completedAt: task.completedAt };
  });
}

function cleanHistory(history) {
  const clean = {};
  if (!isPlainObject(history)) return clean;
  Object.keys(history).forEach(function (key) {
    const day = history[key];
    if (!DAY_KEY_PATTERN.test(key) || !isPlainObject(day)) return;
    if (!Number.isInteger(day.sessions) || day.sessions < 0) return;
    if (!Number.isFinite(day.minutes) || day.minutes < 0) return;
    clean[key] = { sessions: day.sessions, minutes: day.minutes };
  });
  return clean;
}

function cleanTimer(timer) {
  const clean = { mode: "focus", remainingMs: null, endTime: null };
  if (!isPlainObject(timer)) return clean;
  clean.mode = timer.mode === "break" ? "break" : "focus";
  const longest = MAX_FOCUS_MINUTES * 60 * 1000;
  // An end time can only lie at most one full session ahead; anything later is not trusted.
  if (isTimestamp(timer.endTime) && timer.endTime <= Date.now() + longest) clean.endTime = timer.endTime;
  if (Number.isFinite(timer.remainingMs) && timer.remainingMs > 0 && timer.remainingMs <= longest) {
    clean.remainingMs = timer.remainingMs;
  }
  return clean;
}

// Read saved data. Anything missing or malformed gets a default value.
function loadData() {
  const defaults = {
    focusMinutes: 25,
    breakMinutes: 5,
    theme: "light",                 // "light" or "dark"
    tasks: [],                      // current tasks: { id, text, done, completedAt }
    selectedTaskId: null,
    archive: [],                    // archived tasks: { id, text, completedAt }
    history: {},                    // focus sessions per day, e.g. { "2026-10-20": { sessions: 3, minutes: 75 } }
    timer: { mode: "focus", remainingMs: null, endTime: null }, // so the timer survives page changes
  };

  const saved = readSaved();
  if (!isPlainObject(saved)) return defaults;

  const data = {
    focusMinutes: wholeMinutes(saved.focusMinutes, MAX_FOCUS_MINUTES, defaults.focusMinutes),
    breakMinutes: wholeMinutes(saved.breakMinutes, MAX_BREAK_MINUTES, defaults.breakMinutes),
    theme: saved.theme === "dark" ? "dark" : "light",
    tasks: cleanTasks(saved.tasks),
    selectedTaskId: null,
    archive: cleanArchive(saved.archive),
    history: cleanHistory(saved.history),
    timer: cleanTimer(saved.timer),
  };
  if (data.tasks.some(function (task) { return task.id === saved.selectedTaskId; })) {
    data.selectedTaskId = saved.selectedTaskId;
  }

  // The first version stored one total "sessions" number. Move it into today's history once.
  if (Number.isInteger(saved.sessions) && saved.sessions > 0 && Object.keys(data.history).length === 0) {
    data.history[dateKey(new Date())] = {
      sessions: saved.sessions,
      minutes: saved.sessions * data.focusMinutes,
    };
  }

  return data;
}

function saveData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    // Storage can be blocked (e.g. some private windows). The app still works, it just won't remember.
  }
}

// Load the latest data, change it, and save it again — all in one step.
// Example: updateData(function (data) { data.theme = "dark"; });
function updateData(change) {
  const data = loadData();
  change(data);
  saveData(data);
  return data;
}

// A date as "YYYY-MM-DD" in the user's local time zone (used as a key for each day).
function dateKey(date) {
  return (
    date.getFullYear() + "-" +
    String(date.getMonth() + 1).padStart(2, "0") + "-" +
    String(date.getDate()).padStart(2, "0")
  );
}

// Light or dark colors are switched by a data-theme attribute on <html> (see styles.css).
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme === "dark" ? "dark" : "light";
}

applyTheme(loadData().theme);

// If the theme is changed in another tab, follow along.
window.addEventListener("storage", function (event) {
  if (event.key === STORAGE_KEY) applyTheme(loadData().theme);
});
