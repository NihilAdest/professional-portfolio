// =====================================================
// storage.js — shared by every page.
// Loads and saves the app's data in localStorage, and applies the color theme.
// It is loaded in the <head> so the theme is set before the page is drawn
// (this avoids a flash of the wrong colors).
// =====================================================

const STORAGE_KEY = "pomodoro-data";

// Read saved data. Anything missing gets a default value.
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

  let saved = null;
  try {
    saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
  } catch (error) {
    saved = null; // broken data: start fresh
  }
  const data = { ...defaults, ...saved };

  // The first version stored one total "sessions" number. Move it into today's history once.
  if (typeof data.sessions === "number") {
    if (data.sessions > 0 && Object.keys(data.history).length === 0) {
      data.history[dateKey(new Date())] = {
        sessions: data.sessions,
        minutes: data.sessions * data.focusMinutes,
      };
    }
    delete data.sessions;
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
