# Static showcase source handoff — v0.4A

This is an exact source snapshot for integrating three independent static applications into NihilAdest/professional-portfolio. It is an input bundle, not an integrated or tested portfolio release.

- `pomodoro/`: existing Pomodoro Timer source from the owner’s archive; local `.claude` settings excluded.
- `task-tracker/`: reconstructed by ChatGPT from Assignment 6 specifications. Preserve the original specifications as historical references; requirements take precedence over the task list (100-character limit). The nested AGENTS.md is historical task-tracker context, not an override of portfolio-level CLAUDE.md.
- `snake/`: new ChatGPT implementation, including original Node game-logic tests.

No flashcard code, API keys, backend or dependencies are intended for this iteration. No application source has been edited for this packaging step. The ZIP and Markdown contain identical application source files. Use either representation, not both. Each file below has its destination-relative path and SHA-256. For Markdown reconstruction, preserve the code and file paths; line endings/final newlines may differ.

Integration cautions: Pomodoro uses `innerHTML` at four sites, `pomodoro-data` as a storage key, and separate Timer/Archive/Settings HTML pages. Refactor incompatible DOM sinks rather than relaxing CSP; namespace storage safely and preserve its app-local theme and timer behavior. The other two apps already use prefixed storage keys. Namespacing is not a security boundary. Actual browser integration tests are still required.

## Source files

### `pomodoro/app.js`

SHA-256: `ac301d4f79aff769545a27c8811926d40785ed47d24a5d4344b1c1e763873689`

````javascript
// =====================================================
// app.js — the Timer page.
// Uses loadData(), saveData() and dateKey() from storage.js.
// =====================================================

// ---------- App state ----------

// Everything that gets saved (durations, tasks, history...) lives in `data`.
const data = loadData();

// The live timer. Its important parts are copied into data.timer by saveTimer().
const timer = {
  mode: data.timer.mode === "break" ? "break" : "focus",
  isRunning: false,
  remainingMs: 0,
  endTime: null,      // the exact clock time the session ends (only while running)
  intervalId: null,
};

// ---------- Grab elements from the page ----------

const timeEl = document.getElementById("time");
const modeLabelEl = document.getElementById("mode-label");
const ringEl = document.getElementById("ring-progress");
const startPauseBtn = document.getElementById("start-pause");
const resetBtn = document.getElementById("reset");
const modeButtons = document.querySelectorAll(".mode-btn");
const sessionCountEl = document.getElementById("session-count");
const currentTaskEl = document.getElementById("current-task");

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const emptyTasksEl = document.getElementById("empty-tasks");
const archiveBtn = document.getElementById("archive-done");

const noticeEl = document.getElementById("notice");
const noticeText = document.getElementById("notice-text");
const noticeClose = document.getElementById("notice-close");

// The ring's full length. Shrinking the visible part shows progress.
const RING_LENGTH = 2 * Math.PI * Number(ringEl.getAttribute("r"));
ringEl.style.strokeDasharray = RING_LENGTH;

// ---------- Helpers ----------

// Length of the current mode in milliseconds
function totalMs() {
  const minutes = timer.mode === "focus" ? data.focusMinutes : data.breakMinutes;
  return minutes * 60 * 1000;
}

// Turn milliseconds into "MM:SS"
function formatTime(ms) {
  const totalSeconds = Math.ceil(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");
}

function sessionsToday() {
  const today = data.history[dateKey(new Date())];
  return today ? today.sessions : 0;
}

// ---------- Drawing the timer ----------

function renderTimer() {
  const text = formatTime(timer.remainingMs);
  const modeName = timer.mode === "focus" ? "Focus" : "Break";

  timeEl.textContent = text;
  modeLabelEl.textContent = modeName;
  document.title = text + " · " + modeName;

  // Ring: full at the start, empty at the end
  const fractionLeft = timer.remainingMs / totalMs();
  ringEl.style.strokeDashoffset = RING_LENGTH * (1 - fractionLeft);

  startPauseBtn.textContent = timer.isRunning ? "Pause" : "Start";

  modeButtons.forEach(function (button) {
    button.setAttribute("aria-pressed", String(button.dataset.mode === timer.mode));
  });

  // Recalculated every tick, so the count starts again at 0 after midnight
  sessionCountEl.textContent = sessionsToday();
}

// ---------- Timer logic ----------
// Browsers slow down timers in background tabs, so we never just "subtract 1 second".
// Instead we remember the clock time the session should end (endTime) and,
// on every tick, work out how much time is left from the real clock.

function start() {
  if (timer.isRunning) return;
  timer.isRunning = true;
  timer.endTime = Date.now() + timer.remainingMs;
  timer.intervalId = setInterval(tick, 250);
  saveTimer();
  renderTimer();
}

function pause() {
  if (!timer.isRunning) return;
  tick(); // capture the exact remaining time first
  timer.isRunning = false;
  clearInterval(timer.intervalId);
  saveTimer();
  renderTimer();
}

function reset() {
  timer.isRunning = false;
  clearInterval(timer.intervalId);
  timer.remainingMs = totalMs();
  saveTimer();
  renderTimer();
}

function tick() {
  if (!timer.isRunning) return;
  timer.remainingMs = Math.max(0, timer.endTime - Date.now());
  if (timer.remainingMs === 0) {
    finishSession(timer.endTime);
  } else {
    renderTimer();
  }
}

// Switch to "focus" or "break". The new session waits for the user to press Start.
function setMode(mode) {
  timer.mode = mode;
  reset();
}

function finishSession(endedAt) {
  if (timer.mode === "focus") {
    recordSession(endedAt);
    showNotice("Focus session complete! Time for a break.");
    setMode("break");
  } else {
    showNotice("Break is over. Ready to focus again?");
    setMode("focus");
  }
  playChime();
}

// Add one focus session to the day it finished on.
function recordSession(endedAt) {
  const key = dateKey(new Date(endedAt));
  const day = data.history[key] || { sessions: 0, minutes: 0 };
  day.sessions += 1;
  day.minutes += data.focusMinutes;
  data.history[key] = day;
  saveData(data);
}

// Save the timer so it keeps going if you visit another page and come back.
// remainingMs is null when the timer hasn't been started, so new durations from Settings apply.
function saveTimer() {
  const isFresh = !timer.isRunning && timer.remainingMs === totalMs();
  data.timer = {
    mode: timer.mode,
    endTime: timer.isRunning ? timer.endTime : null,
    remainingMs: timer.isRunning || isFresh ? null : timer.remainingMs,
  };
  saveData(data);
}

// Pick up where the timer left off when the page loads.
function restoreTimer() {
  const saved = data.timer;
  if (saved.endTime && saved.endTime > Date.now()) {
    // Still running: continue toward the same end time
    timer.remainingMs = saved.endTime - Date.now();
    start();
  } else if (saved.endTime) {
    // It finished while you were on another page
    finishSession(saved.endTime);
  } else if (saved.remainingMs) {
    // Paused part-way through
    timer.remainingMs = Math.min(saved.remainingMs, totalMs());
  } else {
    timer.remainingMs = totalMs();
  }
}

// ---------- Notification ----------

function showNotice(message) {
  noticeText.textContent = message;
  noticeEl.hidden = false;
  noticeClose.focus();
}

function hideNotice() {
  noticeEl.hidden = true;
}

// A short, gentle tone. Wrapped in try/catch because audio may be unavailable.
function playChime() {
  try {
    const audio = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audio.createOscillator();
    const volume = audio.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = 660;
    volume.gain.setValueAtTime(0.2, audio.currentTime);
    volume.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 1.2);
    oscillator.connect(volume);
    volume.connect(audio.destination);
    oscillator.start();
    oscillator.stop(audio.currentTime + 1.2);
  } catch (error) {
    // No sound — the visual notification is still shown.
  }
}

// ---------- Tasks ----------

function renderTasks() {
  taskList.innerHTML = "";

  data.tasks.forEach(function (task) {
    const isSelected = task.id === data.selectedTaskId;

    const li = document.createElement("li");
    li.className = "task" + (task.done ? " done" : "") + (isSelected ? " selected" : "");

    // Checkbox to mark the task complete
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.id = "task-" + task.id;
    checkbox.addEventListener("change", function () {
      task.done = checkbox.checked;
      task.completedAt = checkbox.checked ? Date.now() : null; // remembered for the archive
      saveData(data);
      renderTasks();
    });

    // The label is linked to the checkbox, so clicking the text toggles it too
    const label = document.createElement("label");
    label.className = "task-text";
    label.htmlFor = checkbox.id;
    label.textContent = task.text; // textContent is safe: it never runs HTML

    const actions = document.createElement("div");
    actions.className = "task-actions";

    // Button to choose this as the task you're focusing on
    const focusBtn = document.createElement("button");
    focusBtn.type = "button";
    focusBtn.className = "icon-btn";
    focusBtn.textContent = isSelected ? "Focusing" : "Focus";
    focusBtn.setAttribute("aria-pressed", String(isSelected));
    focusBtn.setAttribute("aria-label", "Focus on " + task.text);
    focusBtn.addEventListener("click", function () {
      data.selectedTaskId = isSelected ? null : task.id;
      saveData(data);
      renderTasks();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "icon-btn";
    deleteBtn.textContent = "Delete";
    deleteBtn.setAttribute("aria-label", "Delete " + task.text);
    deleteBtn.addEventListener("click", function () {
      deleteTask(task.id);
    });

    actions.append(focusBtn, deleteBtn);
    li.append(checkbox, label, actions);
    taskList.append(li);
  });

  emptyTasksEl.hidden = data.tasks.length > 0;

  // Show "Archive completed (2)" only when there is something to archive
  const doneCount = data.tasks.filter(function (t) { return t.done; }).length;
  archiveBtn.hidden = doneCount === 0;
  archiveBtn.textContent = "Archive completed (" + doneCount + ")";

  renderCurrentTask();
}

function renderCurrentTask() {
  const task = data.tasks.find(function (t) { return t.id === data.selectedTaskId; });
  if (task) {
    currentTaskEl.innerHTML = "Working on: <strong></strong>";
    currentTaskEl.querySelector("strong").textContent = task.text;
  } else {
    currentTaskEl.textContent = "No task selected";
  }
}

function addTask(text) {
  data.tasks.push({ id: Date.now(), text: text, done: false, completedAt: null });
  saveData(data);
  renderTasks();
}

function deleteTask(id) {
  data.tasks = data.tasks.filter(function (t) { return t.id !== id; });
  if (data.selectedTaskId === id) data.selectedTaskId = null;
  saveData(data);
  renderTasks();
  taskInput.focus(); // keep keyboard focus somewhere sensible
}

// Move finished tasks to the archive. With onlyOlderDays = true, only tasks
// finished before today are moved (this runs automatically when the page opens).
function archiveCompleted(onlyOlderDays) {
  const today = dateKey(new Date());

  const toArchive = data.tasks.filter(function (task) {
    if (!task.done) return false;
    if (!onlyOlderDays) return true;
    return task.completedAt && dateKey(new Date(task.completedAt)) !== today;
  });
  if (toArchive.length === 0) return;

  toArchive.forEach(function (task) {
    data.archive.push({
      id: task.id,
      text: task.text,
      completedAt: task.completedAt || Date.now(),
    });
    if (data.selectedTaskId === task.id) data.selectedTaskId = null;
  });
  data.tasks = data.tasks.filter(function (task) { return !toArchive.includes(task); });
  saveData(data);
  renderTasks();
}

// ---------- Event listeners ----------

startPauseBtn.addEventListener("click", function () {
  if (timer.isRunning) pause();
  else start();
});

resetBtn.addEventListener("click", reset);

modeButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    setMode(button.dataset.mode);
  });
});

taskForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading
  const text = taskInput.value.trim();
  if (text === "") return;
  addTask(text);
  taskInput.value = "";
});

archiveBtn.addEventListener("click", function () {
  archiveCompleted(false);
  taskInput.focus();
});

noticeClose.addEventListener("click", hideNotice);

// Keyboard shortcuts: Space = start/pause, R = reset, Escape = close notification.
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    hideNotice();
    return;
  }

  // Don't steal keys while typing, or when a button/link/checkbox already handles the key itself.
  const tag = event.target.tagName;
  if (["INPUT", "TEXTAREA", "BUTTON", "SELECT", "A"].includes(tag)) return;
  if (event.ctrlKey || event.metaKey || event.altKey) return;

  if (event.key === " ") {
    event.preventDefault(); // stop the page from scrolling
    if (timer.isRunning) pause();
    else start();
  } else if (event.key === "r" || event.key === "R") {
    reset();
  }
});

// When you come back to the tab, update straight away instead of waiting for the next tick.
document.addEventListener("visibilitychange", tick);

// If Settings or Archive is open in another tab and changes something, pick up the changes.
window.addEventListener("storage", function (event) {
  if (event.key !== STORAGE_KEY) return;
  const wasFresh = !timer.isRunning && timer.remainingMs === totalMs();
  const latest = loadData();
  data.focusMinutes = latest.focusMinutes;
  data.breakMinutes = latest.breakMinutes;
  data.theme = latest.theme;
  data.tasks = latest.tasks;
  data.archive = latest.archive;
  data.history = latest.history;
  data.selectedTaskId = latest.selectedTaskId;
  if (wasFresh) timer.remainingMs = totalMs(); // an unstarted timer shows the new duration
  renderTimer();
  renderTasks();
});

// ---------- First draw ----------

archiveCompleted(true); // tasks finished on earlier days go to the archive
restoreTimer();
renderTimer();
renderTasks();
````

### `pomodoro/archive.html`

SHA-256: `1529a9a8cb9a5503b7aca97c7e80e41861634957b6454759a6ea86594774ff58`

````html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Archive · Pomodoro</title>
  <link rel="stylesheet" href="styles.css">
  <script src="storage.js"></script>
</head>
<body>
  <main class="layout layout-single">
    <header class="app-header">
      <div class="brand">
        <h1>Pomodoro</h1>
        <nav class="nav" aria-label="Main">
          <a href="index.html">Timer</a>
          <a href="archive.html" aria-current="page">Archive</a>
          <a href="settings.html">Settings</a>
        </nav>
      </div>
    </header>

    <h2 class="page-title">Archive</h2>

    <!-- Overall statistics (filled in by archive.js) -->
    <section class="card" aria-labelledby="stats-heading">
      <h3 id="stats-heading">Statistics</h3>
      <dl id="stats" class="stats"></dl>
    </section>

    <!-- One block per day: sessions and the tasks finished that day -->
    <section aria-labelledby="days-heading">
      <h3 id="days-heading" class="section-title">By day</h3>
      <p class="hint archive-hint">
        Completed tasks move here when you press “Archive completed” on the Timer page,
        or automatically the day after you finish them.
      </p>
      <div id="days" class="days"></div>
      <p id="empty-archive" class="empty" hidden>
        Nothing here yet. Finish a focus session or archive a completed task to see it here.
      </p>
    </section>
  </main>

  <script src="archive.js"></script>
</body>
</html>
````

### `pomodoro/archive.js`

SHA-256: `bef373ef45f2c69ef91d870abae1198d6dd782c8ed83f50096a1e59b6086280e`

````javascript
// =====================================================
// archive.js — the Archive page (statistics and finished tasks by day).
// Uses loadData(), updateData() and dateKey() from storage.js.
// =====================================================

const statsEl = document.getElementById("stats");
const daysEl = document.getElementById("days");
const emptyArchiveEl = document.getElementById("empty-archive");

// ---------- Helpers ----------

// 135 -> "2 h 15 min", 45 -> "45 min"
function formatMinutes(totalMinutes) {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours === 0) return minutes + " min";
  if (minutes === 0) return hours + " h";
  return hours + " h " + minutes + " min";
}

// "2026-10-20" -> a Date at midnight that day (local time)
function keyToDate(key) {
  const parts = key.split("-").map(Number);
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

// "2026-10-20" -> "Today", "Yesterday" or "Monday, October 19, 2026"
function formatDayHeading(key) {
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  if (key === dateKey(today)) return "Today";
  if (key === dateKey(yesterday)) return "Yesterday";
  return keyToDate(key).toLocaleDateString(undefined, {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });
}

function plural(count, word) {
  return count + " " + word + (count === 1 ? "" : "s");
}

// ---------- Statistics ----------

function calculateStats(data) {
  const days = Object.keys(data.history).filter(function (key) {
    return data.history[key].sessions > 0;
  });

  let totalSessions = 0;
  let totalMinutes = 0;
  let bestDay = null;
  days.forEach(function (key) {
    const day = data.history[key];
    totalSessions += day.sessions;
    totalMinutes += day.minutes;
    if (!bestDay || day.sessions > data.history[bestDay].sessions) bestDay = key;
  });

  // Streak: days in a row with at least one session, counting back from today.
  // If you haven't focused yet today, the streak from yesterday still counts.
  let streak = 0;
  const day = new Date();
  if (!data.history[dateKey(day)]) day.setDate(day.getDate() - 1);
  while (data.history[dateKey(day)] && data.history[dateKey(day)].sessions > 0) {
    streak += 1;
    day.setDate(day.getDate() - 1);
  }

  const today = data.history[dateKey(new Date())];

  return [
    { label: "Total focus sessions", value: totalSessions },
    { label: "Total focus time", value: formatMinutes(totalMinutes) },
    { label: "Sessions today", value: today ? today.sessions : 0 },
    { label: "Current streak", value: plural(streak, "day") },
    { label: "Days with focus", value: days.length },
    { label: "Average per active day", value: days.length ? (totalSessions / days.length).toFixed(1) : "0" },
    {
      label: "Best day",
      value: bestDay ? plural(data.history[bestDay].sessions, "session") : "—",
      note: bestDay ? formatDayHeading(bestDay) : "",
    },
    { label: "Tasks archived", value: data.archive.length },
  ];
}

function renderStats(data) {
  statsEl.innerHTML = "";
  calculateStats(data).forEach(function (stat) {
    const item = document.createElement("div");
    item.className = "stat";

    const label = document.createElement("dt");
    label.textContent = stat.label;

    const value = document.createElement("dd");
    value.textContent = stat.value;
    if (stat.note) {
      const note = document.createElement("span");
      note.className = "stat-note";
      note.textContent = stat.note;
      value.append(note);
    }

    item.append(label, value);
    statsEl.append(item);
  });
}

// ---------- Days ----------

function renderDays(data) {
  daysEl.innerHTML = "";

  // Group archived tasks by the day they were finished
  const tasksByDay = {};
  data.archive.forEach(function (task) {
    const key = dateKey(new Date(task.completedAt));
    if (!tasksByDay[key]) tasksByDay[key] = [];
    tasksByDay[key].push(task);
  });

  // Every day that has sessions or archived tasks, newest first
  const allKeys = new Set(Object.keys(tasksByDay));
  Object.keys(data.history).forEach(function (key) {
    if (data.history[key].sessions > 0) allKeys.add(key);
  });
  const sortedKeys = Array.from(allKeys).sort().reverse(); // "YYYY-MM-DD" sorts correctly as text

  emptyArchiveEl.hidden = sortedKeys.length > 0;

  sortedKeys.forEach(function (key) {
    const history = data.history[key] || { sessions: 0, minutes: 0 };
    const tasks = (tasksByDay[key] || []).sort(function (a, b) { return b.completedAt - a.completedAt; });

    const article = document.createElement("article");
    article.className = "card day";

    const heading = document.createElement("h4");
    heading.textContent = formatDayHeading(key);

    const summary = document.createElement("p");
    summary.className = "day-summary";
    summary.textContent = history.sessions > 0
      ? plural(history.sessions, "focus session") + " · " + formatMinutes(history.minutes)
      : "No focus sessions";
    summary.textContent += " · " + plural(tasks.length, "task") + " finished";

    article.append(heading, summary);

    if (tasks.length > 0) {
      const list = document.createElement("ul");
      list.className = "task-list archive-list";
      tasks.forEach(function (task) {
        list.append(createArchivedTask(task));
      });
      article.append(list);
    }

    daysEl.append(article);
  });
}

function createArchivedTask(task) {
  const li = document.createElement("li");
  li.className = "task";

  const text = document.createElement("span");
  text.className = "task-text";
  text.textContent = task.text; // textContent is safe: it never runs HTML

  const time = document.createElement("span");
  time.className = "task-time";
  time.textContent = new Date(task.completedAt).toLocaleTimeString(undefined, {
    hour: "numeric", minute: "2-digit",
  });

  const actions = document.createElement("div");
  actions.className = "task-actions";

  // Restore puts the task back on the Timer page as unfinished
  const restoreBtn = document.createElement("button");
  restoreBtn.type = "button";
  restoreBtn.className = "icon-btn";
  restoreBtn.textContent = "Restore";
  restoreBtn.setAttribute("aria-label", "Restore " + task.text + " to the task list");
  restoreBtn.addEventListener("click", function () {
    updateData(function (data) {
      data.archive = data.archive.filter(function (t) { return t.id !== task.id; });
      data.tasks.push({ id: task.id, text: task.text, done: false, completedAt: null });
    });
    render();
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "icon-btn";
  deleteBtn.textContent = "Delete";
  deleteBtn.setAttribute("aria-label", "Delete " + task.text + " permanently");
  deleteBtn.addEventListener("click", function () {
    if (!confirm('Delete "' + task.text + '" from the archive? This can\'t be undone.')) return;
    updateData(function (data) {
      data.archive = data.archive.filter(function (t) { return t.id !== task.id; });
    });
    render();
  });

  actions.append(restoreBtn, deleteBtn);
  li.append(text, time, actions);
  return li;
}

// ---------- Draw the page ----------

function render() {
  const data = loadData(); // always read the latest saved data
  renderStats(data);
  renderDays(data);
}

// If the Timer page in another tab finishes a session or archives tasks, refresh.
window.addEventListener("storage", function (event) {
  if (event.key === STORAGE_KEY) render();
});

render();
````

### `pomodoro/index.html`

SHA-256: `708b0577409c8c4f2f0fc051b206e5e95c550ea052c7675a8331364a1920bfeb`

````html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Pomodoro Timer</title>
  <link rel="stylesheet" href="styles.css">
  <!-- Loaded early so the saved light/dark theme is applied before the page appears -->
  <script src="storage.js"></script>
</head>
<body>
  <!-- In-app notification shown when a session finishes -->
  <div id="notice" class="notice" role="status" aria-live="polite" hidden>
    <p id="notice-text"></p>
    <button type="button" id="notice-close" class="btn btn-small">Got it</button>
  </div>

  <main class="layout">
    <header class="app-header">
      <div class="brand">
        <h1>Pomodoro</h1>
        <nav class="nav" aria-label="Main">
          <a href="index.html" aria-current="page">Timer</a>
          <a href="archive.html">Archive</a>
          <a href="settings.html">Settings</a>
        </nav>
      </div>
      <p class="sessions">
        Focus sessions today: <strong id="session-count">0</strong>
      </p>
    </header>

    <!-- Timer card (left half on desktop) -->
    <section class="card timer-card" aria-labelledby="timer-heading">
      <h2 id="timer-heading" class="visually-hidden">Timer</h2>

      <div class="mode-switch" role="group" aria-label="Timer mode">
        <button type="button" class="mode-btn" data-mode="focus" aria-pressed="true">Focus</button>
        <button type="button" class="mode-btn" data-mode="break" aria-pressed="false">Break</button>
      </div>

      <div class="dial">
        <!-- Circular progress: the second circle's stroke shrinks as time passes -->
        <svg class="ring" viewBox="0 0 220 220" aria-hidden="true">
          <circle class="ring-track" cx="110" cy="110" r="100"></circle>
          <circle class="ring-progress" id="ring-progress" cx="110" cy="110" r="100"></circle>
        </svg>
        <div class="dial-text">
          <span id="time" class="time" role="timer" aria-live="off">25:00</span>
          <span id="mode-label" class="mode-label">Focus</span>
        </div>
      </div>

      <p id="current-task" class="current-task">No task selected</p>

      <div class="controls">
        <button type="button" id="start-pause" class="btn btn-primary">Start</button>
        <button type="button" id="reset" class="btn">Reset</button>
      </div>
      <p class="hint">Shortcuts: <kbd>Space</kbd> start/pause · <kbd>R</kbd> reset</p>
    </section>

    <!-- Tasks card (right half on desktop) -->
    <section class="card tasks-card" aria-labelledby="tasks-heading">
      <h2 id="tasks-heading">Tasks</h2>
      <form id="task-form" class="task-form">
        <label for="task-input" class="visually-hidden">New task</label>
        <input id="task-input" type="text" placeholder="Add a task…" maxlength="120" autocomplete="off">
        <button type="submit" class="btn btn-primary">Add</button>
      </form>
      <ul id="task-list" class="task-list"></ul>
      <p id="empty-tasks" class="empty">No tasks yet. Add one above.</p>
      <button type="button" id="archive-done" class="btn archive-btn" hidden>Archive completed</button>
    </section>
  </main>

  <script src="app.js"></script>
</body>
</html>
````

### `pomodoro/README.md`

SHA-256: `6378c392aa759863fa4b20aea25fefbe234142a28d6b4a7c638d99ce6141c2ea`

````markdown
# Pomodoro Timer

A small Pomodoro timer built with plain HTML, CSS, and JavaScript. No libraries, no build step, no backend.

## Features

**Timer page** (`index.html`)
- Focus and break timers (25 / 5 minutes by default) with Start, Pause, and Reset
- Focus / Break mode switch. When a session ends, the app shows a notification and switches mode, but waits for you to press Start
- Count of focus sessions completed **today**
- Task list: add, complete, delete, and pick the task you're focusing on
- "Archive completed" button moves finished tasks to the Archive. Tasks you finished on an earlier day are archived automatically
- The timer keeps running while you visit other pages
- Keyboard shortcuts: **Space** = start/pause, **R** = reset, **Esc** = close the notification

**Archive page** (`archive.html`)
- Statistics: total sessions, total focus time, sessions today, current streak, days with focus, average per active day, best day, and tasks archived
- A block for each day showing its focus sessions, focus time, and the tasks finished that day. Each task has **Restore** (back to the task list) and **Delete** buttons

**Settings page** (`settings.html`)
- Focus and break durations
- Light mode (warm neutrals, terracotta accent) or dark mode (grayish black, soft cyan accent)

Everything is saved in the browser with `localStorage`.

## How to run it

**Option 1 — just open it:** double-click `index.html` to open it in your browser.

**Option 2 — local server** (recommended, because some browsers don't share saved data between pages opened as files):

```bash
python -m http.server 8000
```

Then visit <http://localhost:8000>.

## How the files work

| File | What it does |
| --- | --- |
| `index.html` / `app.js` | The Timer page: countdown, progress ring, today's count, and the task list. |
| `archive.html` / `archive.js` | The Archive page: calculates statistics and lists archived tasks grouped by day. |
| `settings.html` / `settings.js` | The Settings page: duration form and the light/dark choice. |
| `storage.js` | Shared by all pages. `loadData()` / `saveData()` / `updateData()` read and write the saved data, `dateKey()` turns a date into `"YYYY-MM-DD"`, and `applyTheme()` sets light or dark mode. |
| `styles.css` | All styling, shared by every page. |

### Saved data

Everything is stored as one JSON object under the `localStorage` key `pomodoro-data`:

```js
{
  focusMinutes: 25,
  breakMinutes: 5,
  theme: "light",                       // or "dark"
  tasks: [{ id, text, done, completedAt }],
  selectedTaskId: null,
  archive: [{ id, text, completedAt }],  // finished tasks
  history: { "2026-10-20": { sessions: 3, minutes: 75 } },  // focus sessions per day
  timer: { mode, endTime, remainingMs }  // lets the timer continue across pages
}
```

### Key ideas

- **Accurate timing:** browsers slow down timers in background tabs, so the app doesn't count down one second at a time. When you press Start, it saves `endTime` (the exact clock time the session should finish). Each tick computes `endTime - Date.now()`, so the time shown is always correct.
- **Timer across pages:** `endTime` is also saved, so when you return to the Timer page it picks up where it left off. If the session ended while you were away, it is still counted.
- **Per-day statistics:** each finished focus session adds 1 to that day's entry in `history`. The Timer page shows today's entry, and the Archive page adds up all days.
- **Themes:** every color in `styles.css` is a CSS variable. Dark mode redefines those variables under `:root[data-theme="dark"]`. `storage.js` is loaded in the `<head>` so the right theme is applied before the page appears.
- **Safety:** task text is inserted with `textContent`, so typing HTML into a task can't break the page.

## Notes

- Changing durations while a session is running or paused keeps that session's time. The new length applies after Reset or when you switch modes.
- If a session ends while the tab is in the background, the notification appears as soon as the browser runs the timer again, at the latest when you come back to the tab.
````

### `pomodoro/settings.html`

SHA-256: `756e685e59b255fe49c93730b66f111ab568945675f01b812b8a883ff376930a`

````html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Settings · Pomodoro</title>
  <link rel="stylesheet" href="styles.css">
  <script src="storage.js"></script>
</head>
<body>
  <main class="layout layout-single">
    <header class="app-header">
      <div class="brand">
        <h1>Pomodoro</h1>
        <nav class="nav" aria-label="Main">
          <a href="index.html">Timer</a>
          <a href="archive.html">Archive</a>
          <a href="settings.html" aria-current="page">Settings</a>
        </nav>
      </div>
    </header>

    <h2 class="page-title">Settings</h2>

    <section class="card" aria-labelledby="durations-heading">
      <h3 id="durations-heading">Durations</h3>
      <form id="settings-form" class="settings-form">
        <div class="field">
          <label for="focus-minutes">Focus (minutes)</label>
          <input id="focus-minutes" type="number" min="1" max="120" step="1" required>
        </div>
        <div class="field">
          <label for="break-minutes">Break (minutes)</label>
          <input id="break-minutes" type="number" min="1" max="60" step="1" required>
        </div>
        <button type="submit" class="btn btn-primary">Save</button>
      </form>
      <p id="settings-message" class="settings-message" role="status"></p>
    </section>

    <section class="card" aria-labelledby="appearance-heading">
      <h3 id="appearance-heading">Appearance</h3>
      <fieldset class="theme-choice">
        <legend class="visually-hidden">Color theme</legend>
        <label class="theme-option">
          <input type="radio" name="theme" value="light">
          <span class="swatch swatch-light" aria-hidden="true"></span>
          Light
        </label>
        <label class="theme-option">
          <input type="radio" name="theme" value="dark">
          <span class="swatch swatch-dark" aria-hidden="true"></span>
          Dark
        </label>
      </fieldset>
    </section>
  </main>

  <script src="settings.js"></script>
</body>
</html>
````

### `pomodoro/settings.js`

SHA-256: `c4dccd10d9f421e5bcb05aa6b79a08a47a210a7f554d064d0cdd03f901448dce`

````javascript
// =====================================================
// settings.js — the Settings page (durations and light/dark theme).
// Uses loadData(), updateData() and applyTheme() from storage.js.
// =====================================================

const settingsForm = document.getElementById("settings-form");
const focusInput = document.getElementById("focus-minutes");
const breakInput = document.getElementById("break-minutes");
const settingsMessage = document.getElementById("settings-message");
const themeRadios = document.querySelectorAll('input[name="theme"]');

// Keep a number between min and max, falling back if it isn't a number
function clampMinutes(value, min, max, fallback) {
  const number = Math.round(Number(value));
  if (!Number.isFinite(number)) return fallback;
  return Math.min(max, Math.max(min, number));
}

// Show the saved values in the form
function fillForm() {
  const data = loadData();
  focusInput.value = data.focusMinutes;
  breakInput.value = data.breakMinutes;
  themeRadios.forEach(function (radio) {
    radio.checked = radio.value === data.theme;
  });
}

settingsForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading
  const data = updateData(function (data) {
    data.focusMinutes = clampMinutes(focusInput.value, 1, 120, data.focusMinutes);
    data.breakMinutes = clampMinutes(breakInput.value, 1, 60, data.breakMinutes);
  });
  focusInput.value = data.focusMinutes;
  breakInput.value = data.breakMinutes;
  settingsMessage.textContent = "Saved. A session that's already running or paused keeps its current time.";
});

// The theme changes as soon as you pick one
themeRadios.forEach(function (radio) {
  radio.addEventListener("change", function () {
    updateData(function (data) { data.theme = radio.value; });
    applyTheme(radio.value);
  });
});

// If the theme changes in another tab, update the radio buttons.
// (The duration boxes are left alone so we never overwrite something you're typing.)
window.addEventListener("storage", function (event) {
  if (event.key !== STORAGE_KEY) return;
  const theme = loadData().theme;
  themeRadios.forEach(function (radio) {
    radio.checked = radio.value === theme;
  });
});

fillForm();
````

### `pomodoro/storage.js`

SHA-256: `e1a8f495e5dd4bd766b7cbb3ddd48c29b73619de88698f251c8d4ced184bb4a4`

````javascript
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
````

### `pomodoro/styles.css`

SHA-256: `52e17332a609ec7deb5d8ab92385440df56cbb36843a236688d201a35d2db790`

````css
/* ---------- Colors ----------
   Every color is a variable, so switching theme only means swapping these values.
   storage.js sets <html data-theme="light"> or <html data-theme="dark">. */
:root {
  /* Light mode: warm neutrals with a terracotta accent */
  --bg: #f4efe8;          /* page background */
  --card: #fbf8f3;        /* cards */
  --surface: #ffffff;     /* inputs and plain buttons */
  --border: #e4dacd;
  --text: #3a322b;
  --muted: #6f6458;
  --track: #e8dfd3;       /* empty part of the ring, mode switch background */
  --accent: #b4532f;
  --accent-hover: #974325;
  --accent-soft: #f3e1d8; /* light tint of the accent for highlights */
  --on-accent: #ffffff;   /* text on top of the accent color */
  --notice-bg: #3a322b;
  --notice-text: #ffffff;
  --shadow: rgba(58, 50, 43, 0.12);
  --radius: 16px;
  color-scheme: light;    /* native controls (checkboxes, number arrows) match the theme */
}

:root[data-theme="dark"] {
  /* Dark mode: grayish black with a soft (not too bright) cyan accent */
  --bg: #161819;
  --card: #1f2224;
  --surface: #282c2f;
  --border: #353a3e;
  --text: #e3e6e8;
  --muted: #9aa3a9;
  --track: #2c3134;
  --accent: #4fa8b8;
  --accent-hover: #67b8c6;
  --accent-soft: #1f3438;
  --on-accent: #0f1416;   /* dark text reads better on the cyan */
  --notice-bg: #2c3134;
  --notice-text: #e3e6e8;
  --shadow: rgba(0, 0, 0, 0.4);
  color-scheme: dark;
}

/* ---------- Basics ---------- */
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  line-height: 1.5;
}

h1, h2, h3, h4 {
  margin: 0;
  font-weight: 600;
}

h1 { font-size: 1.6rem; }
h2, h3 { font-size: 1.1rem; margin-bottom: 0.75rem; }
h4 { font-size: 1rem; }

/* Hides text visually but keeps it for screen readers */
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

/* ---------- Layout ---------- */
.layout {
  max-width: 960px;
  margin: 0 auto;
  padding: 24px 16px 48px;
  display: grid;
  gap: 20px;
  grid-template-columns: 1fr;
  grid-template-areas:
    "header"
    "timer"
    "tasks";
}

.app-header { grid-area: header; }
.timer-card { grid-area: timer; }
.tasks-card { grid-area: tasks; }

/* Desktop: timer on the left half, tasks on the right half (same height) */
@media (min-width: 760px) {
  .layout {
    grid-template-columns: 1fr 1fr;
    grid-template-areas:
      "header header"
      "timer tasks";
  }
}

/* Archive and Settings pages: one simple column
   (".layout.layout-single" is more specific, so it wins over the desktop two-column rule) */
.layout.layout-single {
  max-width: 760px;
  grid-template-columns: 1fr;
  grid-template-areas: none;
}

.layout.layout-single > * {
  grid-area: auto; /* no named areas here: just stack everything in order */
}

.page-title {
  font-size: 1.4rem;
  margin: 0;
}

.section-title {
  margin: 8px 0 4px;
}

/* ---------- Header and navigation ---------- */
.app-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.brand {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 20px;
}

.nav {
  display: flex;
  gap: 4px;
}

.nav a {
  color: var(--muted);
  text-decoration: none;
  padding: 6px 14px;
  border-radius: 999px;
  font-weight: 500;
}

.nav a:hover {
  color: var(--text);
  background: var(--track);
}

.nav a[aria-current="page"] {
  color: var(--accent);
  background: var(--accent-soft);
}

.sessions {
  margin: 0;
  color: var(--muted);
}

.sessions strong {
  color: var(--accent);
  font-size: 1.2rem;
}

.card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 20px;
  box-shadow: 0 1px 2px var(--shadow);
}

/* ---------- Buttons ---------- */
.btn {
  font: inherit;
  font-weight: 500;
  padding: 10px 20px;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  cursor: pointer;
  min-height: 44px; /* comfortable touch target */
}

.btn:hover { background: var(--accent-soft); }

.btn-primary {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--on-accent);
}

.btn-primary:hover { background: var(--accent-hover); }

.btn-small {
  padding: 6px 14px;
  min-height: 36px;
}

/* Clear focus outline for keyboard users */
button:focus-visible,
input:focus-visible,
a:focus-visible {
  outline: 3px solid var(--accent);
  outline-offset: 2px;
}

/* ---------- Timer ---------- */
.timer-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 16px;
}

.mode-switch {
  display: inline-flex;
  background: var(--track);
  border-radius: 999px;
  padding: 4px;
}

.mode-btn {
  font: inherit;
  border: none;
  background: transparent;
  color: var(--muted);
  padding: 8px 22px;
  border-radius: 999px;
  cursor: pointer;
  min-height: 40px;
}

.mode-btn[aria-pressed="true"] {
  background: var(--card);
  color: var(--text);
  font-weight: 600;
  box-shadow: 0 1px 3px var(--shadow);
}

.dial {
  position: relative;
  width: min(300px, 75vw);
  aspect-ratio: 1;
}

.ring {
  width: 100%;
  height: 100%;
  transform: rotate(-90deg); /* start the progress at 12 o'clock */
}

.ring-track,
.ring-progress {
  fill: none;
  stroke-width: 10;
}

.ring-track { stroke: var(--track); }

.ring-progress {
  stroke: var(--accent);
  stroke-linecap: round;
  transition: stroke-dashoffset 0.3s linear;
}

.dial-text {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.time {
  font-size: clamp(3rem, 14vw, 4.5rem);
  font-weight: 300;
  font-variant-numeric: tabular-nums; /* stops digits from jumping around */
  letter-spacing: 0.02em;
}

.mode-label {
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: 0.12em;
  font-size: 0.85rem;
}

.current-task {
  margin: 0;
  color: var(--muted);
  max-width: 100%;
  overflow-wrap: anywhere;
}

.current-task strong { color: var(--text); }

.controls {
  display: flex;
  gap: 12px;
}

.controls .btn { min-width: 110px; }

.hint {
  margin: 0;
  font-size: 0.85rem;
  color: var(--muted);
}

kbd {
  font-family: inherit;
  font-size: 0.8rem;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 4px;
  padding: 1px 6px;
}

/* ---------- Tasks ---------- */
.tasks-card {
  display: flex;
  flex-direction: column; /* lets the archive button sit at the bottom of the card */
}

.task-form {
  display: flex;
  gap: 8px;
}

input[type="text"],
input[type="number"] {
  font: inherit;
  color: var(--text);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 9px 12px;
  min-height: 44px;
  width: 100%;
}

.task-list {
  list-style: none;
  margin: 12px 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.task {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  border-radius: 10px;
  border: 1px solid transparent;
}

.task.selected {
  border-color: var(--accent);
  background: var(--accent-soft);
}

.task input[type="checkbox"] {
  width: 20px;
  height: 20px;
  accent-color: var(--accent);
  flex-shrink: 0;
}

.task-text {
  flex: 1;
  overflow-wrap: anywhere;
}

.task.done .task-text {
  text-decoration: line-through;
  color: var(--muted);
}

.task-actions {
  display: flex;
  gap: 4px;
  flex-shrink: 0;
}

.icon-btn {
  font: inherit;
  font-size: 0.85rem;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  border-radius: 8px;
  padding: 4px 10px;
  min-height: 36px;
  cursor: pointer;
}

.icon-btn:hover { background: var(--accent-soft); }

.icon-btn[aria-pressed="true"] {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--on-accent);
}

.empty {
  color: var(--muted);
  margin: 12px 0 0;
}

.tasks-card .task-list {
  margin-bottom: 16px;   /* keeps a gap above the archive button */
}

.archive-btn {
  margin-top: auto;      /* push to the bottom of the card */
  align-self: flex-start;
}

/* ---------- Settings ---------- */
.settings-form {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 12px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1 1 140px;
}

.field label {
  font-size: 0.9rem;
  color: var(--muted);
}

.settings-message {
  margin: 8px 0 0;
  min-height: 1.5em;
  font-size: 0.9rem;
  color: var(--muted);
}

.theme-choice {
  border: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.theme-option {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 16px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--surface);
  cursor: pointer;
  min-height: 44px;
}

.theme-option input {
  accent-color: var(--accent);
  width: 18px;
  height: 18px;
  margin: 0;
}

/* Highlight the chosen option */
.theme-option:has(input:checked) {
  border-color: var(--accent);
  background: var(--accent-soft);
}

/* Little preview circles: background color with an accent-colored dot */
.swatch {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 1px solid var(--border);
}

.swatch-light { background: radial-gradient(circle, #b4532f 0 30%, #f4efe8 32%); }
.swatch-dark  { background: radial-gradient(circle, #4fa8b8 0 30%, #161819 32%); }

/* ---------- Archive ---------- */
.stats {
  margin: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); /* 2 per row on phones, 4 on desktop */
  gap: 12px;
}

.stat {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 12px 14px;
}

.stat dt {
  font-size: 0.85rem;
  color: var(--muted);
}

.stat dd {
  margin: 2px 0 0;
  font-size: 1.4rem;
  font-weight: 600;
}

.stat-note {
  display: block;
  font-size: 0.8rem;
  font-weight: 400;
  color: var(--muted);
}

.archive-hint {
  margin-bottom: 12px;
}

.days {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.day-summary {
  margin: 2px 0 0;
  color: var(--muted);
  font-size: 0.9rem;
}

.archive-list .task {
  border-color: var(--border);
  background: var(--surface);
}

.task-time {
  color: var(--muted);
  font-size: 0.85rem;
  flex-shrink: 0;
}

/* ---------- Notification banner ---------- */
.notice {
  position: fixed;
  top: 16px;
  left: 50%;
  transform: translateX(-50%);
  width: min(480px, calc(100% - 32px));
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  background: var(--notice-bg);
  color: var(--notice-text);
  padding: 12px 12px 12px 18px;
  border-radius: 14px;
  box-shadow: 0 8px 24px var(--shadow);
  border-left: 6px solid var(--accent);
}

.notice[hidden] { display: none; }

.notice p { margin: 0; }

/* Small phones: let task buttons wrap under the text */
@media (max-width: 420px) {
  .task { flex-wrap: wrap; }
  .task-actions { margin-left: auto; }
}

/* Respect users who prefer less motion */
@media (prefers-reduced-motion: reduce) {
  .ring-progress { transition: none; }
}
````

### `task-tracker/AGENTS.md`

SHA-256: `72e5b3f3d0e5140cfcea18faa569f4b765544f9b36d6c1034af4b073fcea965a`

````markdown
# AGENTS.md

## Project Overview

This project is a small Task Tracker web application created to demonstrate
spec-driven development and the use of AI agents.

The application allows users to create, complete, delete, and filter tasks.
Tasks are stored locally in the user's browser.

## Agent Instructions

Before creating or modifying any code:

1. Read this AGENTS.md file.
2. Read all specification files in the `/specs` directory.
3. Follow the specifications when implementing or modifying the application.
4. Do not add features that are not described in the specifications.
5. If specifications conflict, follow the authority hierarchy defined below.
6. If a requirement is unclear and cannot be resolved from the specifications,
   ask the user for clarification rather than inventing a requirement.

## Technology Constraints

The application MUST use:

- HTML5
- CSS3
- Vanilla JavaScript
- Browser localStorage for task persistence

The application MUST NOT use:

- React
- Vue
- Angular
- Node.js
- External JavaScript libraries
- External CSS frameworks
- A database
- A backend server

The application must run by opening `index.html` in a browser or by using a
local development server such as VS Code Live Server.

## Project Structure

The expected project structure is:

Assignment-6-Agentic-AI/
├── index.html
├── style.css
├── script.js
├── AGENTS.md
└── specs/
    ├── requirements.md
    ├── design.md
    └── tasks.md

Do not create additional files unless they are necessary to satisfy a
specification.

## Specification Authority

When instructions conflict, use the following authority order:

1. AGENTS.md
2. specs/requirements.md
3. specs/design.md
4. specs/tasks.md
5. Existing implementation

A higher-ranked specification overrides a lower-ranked specification.

For example, if `requirements.md` states that tasks have a maximum length of
100 characters but `tasks.md` states that tasks may contain 200 characters,
the 100-character requirement MUST be followed.

Existing code does not override a written specification. If existing code
conflicts with a specification, modify the code to comply with the
specification.

## Coding Guidelines

### HTML

- Use semantic HTML where appropriate.
- Keep the document structure simple.
- Connect the page to `style.css` and `script.js`.
- Include accessible labels or descriptions for interactive controls.

### CSS

- Keep all styling in `style.css`.
- Use clear and descriptive class names.
- Avoid unnecessary animations or complicated visual effects.
- Follow the appearance requirements defined in `specs/design.md`.

### JavaScript

- Keep application logic in `script.js`.
- Use clear variable and function names.
- Keep functions focused on a single responsibility when practical.
- Do not introduce unnecessary dependencies.
- Store persistent task data using localStorage.

## Scope Control

Only implement features required by the specification files.

Do not independently add features such as:

- User accounts
- Cloud synchronization
- AI-generated tasks
- Multiple task lists
- Due dates
- Notifications
- Backend services

A feature may only be added if the specifications are updated to require it.

## Validation

After making changes, verify that:

1. The application loads without JavaScript errors.
2. Users can add tasks.
3. Users can mark tasks as completed.
4. Users can delete tasks.
5. Tasks remain after refreshing the browser.
6. Task filters behave according to the requirements.
7. The implementation follows all specification files.

## Goal

The goal is not to create the most complex Task Tracker possible.

The goal is to create a small, predictable application whose implementation
is controlled by written specifications, demonstrating how structured
instructions can guide an AI coding agent.
````

### `task-tracker/specs/design.md`

SHA-256: `f19d2c5f75a16ff1cd126c91834d4abdcc50527595a966223b4ac2965967301a`

````markdown
# Task Tracker Design Specification

## Overview

The Task Tracker should have a simple, modern interface with all major
features available from a single page.

The design should prioritize readability, simplicity, and ease of use.

## Technology

The application MUST use:

- HTML5 for page structure
- CSS3 for styling
- Vanilla JavaScript for application logic
- Browser localStorage for persistent task storage

The application MUST NOT require a backend server, database, JavaScript
framework, or external library.

## Page Layout

The application SHOULD display its main content inside a centered container.

The interface should contain the following sections in this order:

1. Application title
2. Task input area
3. Task counter
4. Filter controls
5. Task list

## Application Title

The top of the application MUST display:

Task Tracker

A short subtitle MAY appear below the title.

## Task Input Area

The input area MUST contain:

- A text input for entering a task
- An "Add Task" button

The input and button SHOULD appear next to each other on larger screens.

On smaller screens, they MAY stack vertically if necessary.

## Task List

Each task SHOULD appear as a separate visual item.

Each task item MUST contain:

- A completion control
- The task text
- A delete button

Completed tasks SHOULD use a visual treatment such as a line through
the task text and reduced emphasis.

## Filter Controls

The application MUST provide the following filter controls:

- All
- Active
- Completed

The currently selected filter SHOULD be visually distinguishable from
the other filters.

## Task Counter

A task counter MUST display the number of active tasks remaining.

Example:

3 tasks remaining

If only one task remains, the application SHOULD display:

1 task remaining

## Color and Appearance

The application SHOULD use a dark theme.

The design SHOULD include:

- A dark page background
- A slightly lighter main application container
- Light-colored text
- A contrasting accent color for important controls
- Clear hover and focus states for buttons

The interface SHOULD remain visually simple and should not contain
unnecessary decorative elements.

## Responsive Design

The application SHOULD remain usable on smaller screens.

The main application container SHOULD resize to fit the available
screen width.

Text and controls MUST remain readable and usable without horizontal
scrolling.

## Accessibility

Buttons MUST contain understandable text or accessible labels.

The task input MUST have an accessible label or description.

Keyboard users SHOULD be able to access the application's interactive
controls.

Visible focus indicators SHOULD NOT be removed.

## Application Behavior

JavaScript will control:

- Creating tasks
- Completing tasks
- Returning completed tasks to active status
- Deleting tasks
- Filtering tasks
- Updating the task counter
- Saving tasks to localStorage
- Loading tasks from localStorage

The interface SHOULD update immediately after a user action without
requiring the page to reload.

## Storage Design

Tasks MUST be stored in browser localStorage.

Each task SHOULD contain enough information to determine:

- A unique identifier
- The task text
- Whether the task is completed

Example conceptual task structure:

{
  "id": 1,
  "text": "Finish assignment",
  "completed": false
}

The exact JavaScript implementation may vary as long as it satisfies
the requirements.

## Design Constraints

The application SHOULD remain intentionally small.

Do not add additional pages, navigation menus, account systems,
animations, or other features unless required by a higher-authority
specification.
````

### `task-tracker/specs/tasks.md`

SHA-256: `2b293b428632a81e54049e9e59550744edf33ca77f7ca356160c17385ad44b55`

````markdown
# Task Tracker Implementation Tasks

## Purpose

This file breaks the Task Tracker requirements and design into
implementation tasks for the coding agent.

Complete the tasks in the order listed below.

## Task 1: Create the HTML Structure

Create the application structure in `index.html`.

Include:

- Application title
- Task input
- Add Task button
- Active task counter
- All filter button
- Active filter button
- Completed filter button
- Task list container

Connect `style.css` and `script.js` to the HTML document.

## Task 2: Create the Application Styling

Create the application's styles in `style.css`.

Implement:

- Dark page background
- Centered application container
- Light text
- Accent styling for buttons
- Individual task items
- Completed task styling
- Filter button styling
- Selected filter styling
- Button hover states
- Button focus states
- Responsive behavior

## Task 3: Implement Task Creation

In `script.js`, implement the ability to create tasks.

The user should be able to:

- Enter text into the task input
- Select the Add Task button to create a task
- Press Enter to create a task

Do not allow empty tasks.

Tasks may contain up to 200 characters.

## Task 4: Render Tasks

Create JavaScript functionality that displays stored tasks in the
task list.

Each rendered task must contain:

- Completion control
- Task text
- Delete button

The interface should update whenever the task data changes.

## Task 5: Implement Task Completion

Allow users to mark tasks as completed.

Allow completed tasks to be changed back to active.

Update the appearance of the task immediately after its status changes.

## Task 6: Implement Task Deletion

Allow users to delete individual tasks.

After deletion:

- Remove the task from the interface
- Remove the task from persistent storage
- Update the active task counter

## Task 7: Implement Persistent Storage

Use browser localStorage to save the task data.

Save data whenever a task is:

- Created
- Completed
- Changed back to active
- Deleted

Load existing task data when the application starts.

## Task 8: Implement Filters

Implement three task filters:

- All
- Active
- Completed

Only tasks matching the currently selected filter should appear.

The selected filter should be visually distinguishable.

## Task 9: Implement the Task Counter

Display the number of incomplete tasks.

Update the counter whenever task data changes.

Use grammatically correct text for singular and plural values.

Examples:

1 task remaining

4 tasks remaining

## Task 10: Test the Application

Verify that:

- Tasks can be created
- Empty tasks cannot be created
- Task length restrictions work
- Tasks can be completed
- Completed tasks can be returned to active
- Tasks can be deleted
- Tasks persist after refreshing the page
- Filters display the correct tasks
- The counter displays the correct number
- The interface works at different browser widths
- No JavaScript errors appear in the browser console

## Task 11: Verify Specification Compliance

Before considering the application complete:

1. Read `AGENTS.md` again.
2. Read `requirements.md` again.
3. Read `design.md` again.
4. Compare the finished implementation against all specifications.
5. Resolve conflicts according to the specification authority rules
   defined in `AGENTS.md`.
6. Do not add functionality that is outside the defined project scope.
````

### `task-tracker/specs/requirements.md`

SHA-256: `0a9f67567b9cbf953a2abfdf68e092072f0ef2f5e8f7456e8275dcada012db5c`

````markdown
# Task Tracker Requirements

## Purpose

The purpose of this application is to provide a simple browser-based
Task Tracker. Users can create, complete, delete, and filter tasks.

The application is also intended to demonstrate spec-driven development,
where an AI coding agent follows written requirements instead of making
its own product decisions.

## Functional Requirements

### REQ-1: Create Tasks

Users MUST be able to create a new task by entering text into a task
input field and selecting an Add Task button.

Pressing Enter while the task input is selected SHOULD also create
the task.

Empty tasks MUST NOT be created.

### REQ-2: Task Length

A task MUST NOT contain more than 100 characters.

If the user attempts to enter a task longer than 100 characters,
the application MUST prevent additional characters from being entered.

### REQ-3: Display Tasks

Created tasks MUST appear in the task list.

Each task MUST display:

- The task text
- A control for marking the task complete
- A control for deleting the task

### REQ-4: Complete Tasks

Users MUST be able to mark a task as completed.

Completed tasks MUST be visually distinguishable from active tasks.

Users MUST also be able to change a completed task back to active.

### REQ-5: Delete Tasks

Users MUST be able to permanently delete individual tasks.

Deleting one task MUST NOT affect other tasks.

### REQ-6: Persistent Storage

Tasks MUST be stored using browser localStorage.

Tasks MUST remain available after:

- Refreshing the page
- Closing and reopening the browser

Changes to task completion status MUST also be saved.

Deleted tasks MUST be removed from storage.

### REQ-7: Task Filters

The application MUST provide three filters:

- All
- Active
- Completed

The All filter MUST display every task.

The Active filter MUST display only incomplete tasks.

The Completed filter MUST display only completed tasks.

### REQ-8: Task Counter

The application MUST display the number of active tasks remaining.

The counter MUST update whenever a task is:

- Added
- Completed
- Changed back to active
- Deleted

## Non-Functional Requirements

### NFR-1: Simplicity

The application SHOULD have a simple interface that can be understood
without instructions.

### NFR-2: Responsiveness

The application SHOULD remain usable on both desktop and mobile-sized
browser windows.

### NFR-3: Accessibility

Interactive controls SHOULD have clear labels.

Text SHOULD maintain sufficient contrast against its background.

### NFR-4: Performance

User actions SHOULD update the interface immediately without requiring
a page reload.

## Non-Goals

The application MUST NOT include:

- User accounts
- Cloud synchronization
- A backend server
- A database
- AI-generated tasks
- Multiple task lists
- Due dates
- Notifications
- Task sharing

These features are outside the scope of this project.
````

### `task-tracker/index.html`

SHA-256: `cd4a777d6d793b3828234ad731cbe214516101c81fd2ff50318556272c453f29`

````html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none'">
  <title>Task Tracker</title>
  <link rel="stylesheet" href="style.css">
  <script src="script.js" defer></script>
</head>
<body>
  <main class="tracker">
    <header>
      <p class="eyebrow">PERSONAL PRODUCTIVITY</p>
      <h1>Task Tracker</h1>
      <p class="subtitle">Make a list. Make progress.</p>
    </header>
    <form id="task-form">
      <label for="task-input">New task</label>
      <div class="input-row">
        <input id="task-input" type="text" maxlength="100" placeholder="What needs to get done?" required autocomplete="off">
        <button class="add" type="submit">Add Task</button>
      </div>
    </form>
    <p id="task-counter" role="status">0 tasks remaining</p>
    <div class="filters" role="group" aria-label="Filter tasks">
      <button type="button" data-filter="all" aria-pressed="true">All</button>
      <button type="button" data-filter="active" aria-pressed="false">Active</button>
      <button type="button" data-filter="completed" aria-pressed="false">Completed</button>
    </div>
    <p id="storage-message" class="notice" role="status" hidden>Local storage is unavailable. Changes may not survive a refresh.</p>
    <p id="empty-state" class="empty">No tasks yet. Add one to get started.</p>
    <ul id="task-list" aria-label="Tasks"></ul>
    <noscript><p>Enable JavaScript to use Task Tracker.</p></noscript>
  </main>
</body>
</html>
````

### `task-tracker/script.js`

SHA-256: `9e8eee60b7f642d4681d4d2ec45aee2a1fd9b90aa0470ca5ca28ef359b5a80ec`

````javascript
'use strict';
const STORAGE_KEY = 'professional-portfolio:task-tracker:v1';
const MAX_LENGTH = 100;
const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const list = document.getElementById('task-list');
const counter = document.getElementById('task-counter');
const empty = document.getElementById('empty-state');
const notice = document.getElementById('storage-message');
const filters = [...document.querySelectorAll('[data-filter]')];
let filter = 'all';
let tasks = loadTasks();

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) throw new Error('Invalid task storage');
    const ids = new Set();
    return parsed.filter(task => {
      if (!task || typeof task.id !== 'string' || ids.has(task.id) ||
          typeof task.text !== 'string' || !task.text.trim() || task.text.length > MAX_LENGTH ||
          typeof task.completed !== 'boolean') return false;
      ids.add(task.id);
      return true;
    });
  } catch {
    notice.hidden = false;
    return [];
  }
}
function saveTasks() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); notice.hidden = true; }
  catch { notice.hidden = false; }
}
function renderTasks() {
  const activeCount = tasks.filter(task => !task.completed).length;
  counter.textContent = `${activeCount} ${activeCount === 1 ? 'task' : 'tasks'} remaining`;
  const visible = tasks.filter(task => filter === 'all' || (filter === 'active' ? !task.completed : task.completed));
  list.replaceChildren();
  empty.hidden = visible.length !== 0;
  empty.textContent = filter === 'all' ? 'No tasks yet. Add one to get started.' : `No ${filter} tasks.`;
  for (const task of visible) {
    const item = document.createElement('li');
    item.className = task.completed ? 'task completed' : 'task';
    item.dataset.taskId = task.id;
    const label = document.createElement('label');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    const text = document.createElement('span');
    text.className = 'task-text';
    text.textContent = task.text;
    label.append(checkbox, text);
    checkbox.addEventListener('change', () => {
      task.completed = checkbox.checked;
      saveTasks(); renderTasks(); restoreFocus(task.id, 'input');
    });
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'delete';
    button.textContent = 'Delete';
    button.setAttribute('aria-label', `Delete task: ${task.text}`);
    button.addEventListener('click', () => {
      const next = item.nextElementSibling?.dataset.taskId || item.previousElementSibling?.dataset.taskId;
      tasks = tasks.filter(entry => entry.id !== task.id);
      saveTasks(); renderTasks(); restoreFocus(next, 'button');
    });
    item.append(label, button);
    list.append(item);
  }
}
function restoreFocus(id, control) {
  const row = [...list.children].find(item => item.dataset.taskId === id);
  (row?.querySelector(control) || input).focus();
}
function newId() {
  let id;
  do { id = globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`; }
  while (tasks.some(task => task.id === id));
  return id;
}
form.addEventListener('submit', event => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text || text.length > MAX_LENGTH) return;
  tasks.push({ id: newId(), text, completed: false });
  input.value = '';
  saveTasks(); renderTasks(); input.focus();
});
for (const button of filters) {
  button.addEventListener('click', () => {
    filter = button.dataset.filter;
    for (const option of filters) option.setAttribute('aria-pressed', String(option === button));
    renderTasks();
  });
}
renderTasks();
````

### `task-tracker/style.css`

SHA-256: `d0c57141f6711044bb084ec96af24bfe300f9f9bd7bcb9946326e54fa2b62bbc`

````css
:root {
  color-scheme: dark;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  background: #15151b;
  color: #f5f3fa;
  --panel: #202129;
  --surface: #292a35;
  --border: #464655;
  --muted: #bdbcc9;
  --accent: #c4b5fd;
}
* { box-sizing: border-box; }
body { margin: 0; min-height: 100vh; padding: clamp(1rem, 5vw, 4rem) 1rem; }
.tracker { max-width: 42rem; margin: 0 auto; padding: clamp(1.15rem, 4vw, 2.5rem); border: 1px solid var(--border); border-radius: 1.2rem; background: var(--panel); box-shadow: 0 18px 50px #0003; }
.eyebrow { margin: 0 0 .6rem; font-size: .72rem; font-weight: 750; letter-spacing: .16em; color: var(--accent); }
h1 { margin: 0; font-size: clamp(1.8rem, 5vw, 2.5rem); letter-spacing: -.045em; }
.subtitle { color: var(--muted); margin: .5rem 0 2rem; }
label { font-weight: 600; }
.input-row { display: flex; gap: .65rem; margin-top: .5rem; }
input[type=text] { flex: 1; min-width: 0; background: #171820; color: inherit; border: 1px solid var(--border); border-radius: .6rem; padding: .8rem; font: inherit; }
input::placeholder { color: #a5a4b3; }
button { border: 1px solid var(--border); border-radius: .6rem; padding: .65rem .9rem; font: inherit; font-weight: 600; color: inherit; background: var(--surface); cursor: pointer; min-height: 44px; }
button:hover { border-color: var(--accent); background: #353647; }
button.add { color: #211a36; background: var(--accent); border-color: var(--accent); white-space: nowrap; }
button.add:hover { background: #ddd3ff; }
:focus-visible { outline: 3px solid var(--accent); outline-offset: 3px; }
#task-counter { color: var(--muted); margin: 1.45rem 0 .65rem; font-size: .9rem; }
.filters { display: flex; flex-wrap: wrap; gap: .4rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border); }
.filters button { font-size: .9rem; }
.filters button[aria-pressed=true] { color: #211a36; background: var(--accent); border-color: var(--accent); }
#task-list { list-style: none; margin: 1rem 0 0; padding: 0; display: grid; gap: .55rem; }
.task { display: flex; align-items: center; gap: .7rem; padding: .65rem .75rem; background: var(--surface); border: 1px solid var(--border); border-radius: .65rem; }
.task label { display: flex; align-items: center; gap: .65rem; flex: 1; min-width: 0; cursor: pointer; font-weight: 450; }
.task input { width: 1.2rem; height: 1.2rem; flex: none; accent-color: var(--accent); margin: .3rem; }
.task-text { overflow-wrap: anywhere; }
.task.completed .task-text { color: var(--muted); text-decoration: line-through; }
.delete { flex: none; font-size: .85rem; color: #ffb4bd; background: transparent; }
.delete:hover { border-color: #ffb4bd; background: #472b39; }
.empty { text-align: center; padding: 1.5rem .5rem; color: var(--muted); }
.notice { color: #ffd5a0; font-size: .9rem; }
[hidden] { display: none !important; }
@media (max-width: 400px) { .input-row { flex-direction: column; } .add { width: 100%; } .task { gap: .4rem; padding: .5rem; } .delete { padding: .5rem; } }
````

### `snake/README.md`

SHA-256: `d3d561c616b0eed1f54aba2d33deca8d0de5b290e9853ee66ed815ef520ed243`

````markdown
# Snake — Arcade

A standalone browser game created with ChatGPT (GPT-6.2) during Phase 5, Iteration 4 of Gray Gonzalez's AI-assisted professional portfolio. New implementation, not a recovered earlier project. Independent forest-green arcade styling; no third-party assets, packages, backend, API credentials or network requests.

## Run
Open `index.html` in a browser, or serve this directory with a local static HTTP server. For consistent localStorage behavior, use HTTP rather than a file URL. With Python installed, run `python -m http.server 8001 --bind 127.0.0.1` from this directory and open `http://127.0.0.1:8001/`. Stop the server with Ctrl+C.

## Play
Choose Easy, Normal or Hard, then Start game. Use arrow keys, WASD, the on-screen direction pad or swipes on the board. Food adds ten points and one segment. Hitting walls or your own body ends the round. Filling the board wins. Pause/resume using the buttons (or Space when not focused on a form control); Reset returns to the ready state. Switching away from the tab pauses the game. High scores are stored per difficulty on the current browser; if storage is unavailable, they remain in memory during the page session.

## Structure
- `index.html`: semantic controls and canvas.
- `style.css`: independent responsive arcade design.
- `engine.js`: pure rules (movement, food, collisions, scoring).
- `script.js`: browser rendering, timing, input, and storage.
- `tests/engine.test.cjs`: dependency-free Node test suite.

## Verification
`node --check engine.js`, `node --check script.js`, and `node --test tests/engine.test.cjs` passed during generation (10 tests). Browser automation was blocked in the generation environment; actual keyboard/touch input, rendering, storage persistence and mobile layout need owner acceptance testing. No full accessibility compliance claim: the game is visually oriented, though controls have accessible names, keyboard operation and a live phase status.

## Integration
Place runtime files under `apps/snake/` in the portfolio feature branch. Keep tests in the repository test area if preferred and adjust their relative engine import. Add a dedicated portfolio overview with a launch link. Keep the app's CSS independent of the main site. No inline code; the page includes a restrictive meta CSP. Namespaced browser storage is not origin isolation. Do not weaken portfolio CSP or expose development files in the deployment artifact. Retest after integration, including links and the application-specific CSP.
````

### `snake/tests/engine.test.cjs`

SHA-256: `ddc9b418806d2c4d05ce4c37e01492d1cda206d74e91e02bd6371ba584d7a90c`

````javascript
const test=require('node:test');const assert=require('node:assert/strict');const E=require('../engine.js');
const setup=(overrides={})=>({...E.create(()=>0),...overrides});
test('initial snake and safe food',()=>{const s=E.create(()=>0);assert.equal(s.snake.length,3);assert.equal(s.score,0);assert.ok(!s.snake.some(p=>p.x===s.food.x&&p.y===s.food.y));});
test('moves one cell without growing',()=>{const s=E.step(setup());assert.deepEqual(s.snake[0],{x:11,y:10});assert.equal(s.snake.length,3);});
test('eating grows and scores ten',()=>{const s=E.step(setup({food:{x:11,y:10}}),()=>0);assert.equal(s.score,10);assert.equal(s.snake.length,4);assert.notDeepEqual(s.food,s.snake[0]);});
test('direct reverse and invalid direction rejected',()=>{const s=setup();assert.equal(E.turn(s,'left'),s);assert.equal(E.turn(s,'invalid'),s);});
test('queued turns are ordered and limited',()=>{let s=E.turn(E.turn(setup(),'up'),'left');assert.equal(E.turn(s,'down'),s);s=E.step(s);assert.deepEqual(s.snake[0],{x:10,y:9});s=E.step(s);assert.deepEqual(s.snake[0],{x:9,y:9});});
test('wall collision ends game',()=>{const s=E.step(setup({snake:[{x:19,y:10},{x:18,y:10},{x:17,y:10}]}));assert.equal(s.outcome,'lost');assert.equal(E.step(s),s);});
test('body collision ends game',()=>{const s=E.step(setup({snake:[{x:5,y:5},{x:5,y:6},{x:6,y:6},{x:6,y:5},{x:7,y:5}]}));assert.equal(s.outcome,'lost');});
test('moving into vacated tail is legal',()=>{const s=E.step(setup({snake:[{x:5,y:5},{x:5,y:6},{x:6,y:6},{x:6,y:5}]}));assert.equal(s.outcome,null);assert.deepEqual(s.snake[0],{x:6,y:5});});
test('food placement finds only remaining cell',()=>{const full=Array.from({length:400},(_,i)=>({x:i%20,y:Math.floor(i/20)}));assert.deepEqual(E.foodFor(full.slice(0,399)),{x:19,y:19});assert.equal(E.foodFor(full),null);});
test('filling board wins',()=>{const cells=Array.from({length:400},(_,i)=>({x:i%20,y:Math.floor(i/20)}));const snake=[{x:18,y:19},...cells.slice(0,398)];const s=E.step(setup({snake,food:{x:19,y:19},score:3960}));assert.equal(s.outcome,'won');assert.equal(s.score,3970);assert.equal(s.snake.length,400);});
````

### `snake/index.html`

SHA-256: `a356c00f14c388d5a567b6242394c7d63afa9164435c2d9d080c8588550120ff`

````html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none'">
  <meta name="description" content="A classic Snake arcade game with three difficulty modes and local high scores.">
  <title>Snake | Arcade</title>
  <link rel="stylesheet" href="style.css">
  <script src="engine.js" defer></script>
  <script src="script.js" defer></script>
</head>
<body>
  <main class="shell">
    <header class="heading">
      <div><p class="eyebrow"><span class="dot"></span> ARCADE / 001</p><h1>Snake<span>.</span></h1><p class="subtitle">Eat. Grow. Don't hit the walls.</p></div>
      <span class="chip">CLASSIC MODE</span>
    </header>
    <div class="layout">
      <section class="game" aria-label="Snake game">
        <div class="scoreboard">
          <div><span class="stat-label">SCORE</span><strong id="score">000</strong></div>
          <div><span class="stat-label">BEST / MODE</span><strong id="best">000</strong></div>
          <div><span class="stat-label">LENGTH</span><strong id="length">03</strong></div>
        </div>
        <div class="arena" id="arena">
          <canvas id="board" width="480" height="480" role="img" aria-label="Snake playing field" aria-describedby="instructions">A canvas-capable browser is required to play Snake.</canvas>
          <div class="overlay" id="overlay">
            <span class="overlay-kicker" id="overlay-kicker">READY TO PLAY</span>
            <h2 id="overlay-title">Go for a high score.</h2>
            <p id="overlay-text">Collect the glowing food and stay inside the grid.</p>
          </div>
        </div>
        <div class="game-footer"><span id="status" role="status" aria-live="polite">Ready</span><span>20 × 20 GRID</span></div>
      </section>
      <aside class="panel" aria-label="Game controls">
        <h2>Game controls</h2>
        <label for="difficulty">Difficulty</label>
        <select id="difficulty"><option value="easy">Easy · 6 cells/sec</option><option value="normal" selected>Normal · 9 cells/sec</option><option value="hard">Hard · 13 cells/sec</option></select>
        <div class="actions"><button id="start" class="primary" type="button">Start game</button><button id="pause" type="button" disabled>Pause</button><button id="restart" type="button">Reset</button></div>
        <div class="divider"></div>
        <h3>Direction</h3>
        <div class="dpad" aria-label="Direction controls">
          <button type="button" data-dir="up" class="up" aria-label="Move up">↑</button>
          <button type="button" data-dir="left" class="left" aria-label="Move left">←</button>
          <span class="center" aria-hidden="true">•</span>
          <button type="button" data-dir="right" class="right" aria-label="Move right">→</button>
          <button type="button" data-dir="down" class="down" aria-label="Move down">↓</button>
        </div>
        <p class="instructions" id="instructions">Use arrow keys, WASD, the direction buttons or swipe on the board. Press Space to pause or resume when not using a form control. Eat food for 10 points. Avoid the walls and your own tail.</p>
        <p class="note">High scores stay on this browser, separately for each difficulty. No account or internet connection needed.</p>
      </aside>
    </div>
    <footer><span>BUILT WITH HTML / CSS / JAVASCRIPT</span><span>PERSONAL PROJECT · 2026</span></footer>
    <noscript><p>Enable JavaScript to play this game.</p></noscript>
  </main>
</body>
</html>
````

### `snake/script.js`

SHA-256: `e59aa0784ddda85217b66fb8b83bdb67907465e553adaaed7a3e2bf7cf470810`

````javascript
(function () {
  'use strict';
  const E=window.SnakeEngine;
  const $=id=>document.getElementById(id);
  const canvas=$('board'), ctx=canvas.getContext('2d');
  const difficulty=$('difficulty'), start=$('start'), pause=$('pause'), restart=$('restart');
  const speeds={easy:6,normal:9,hard:13};
  const prefix='professional-portfolio:snake:best:v1:';
  const memoryBest={easy:0,normal:0,hard:0};
  function loadBest(mode){try{const n=Number(localStorage.getItem(prefix+mode));if(Number.isSafeInteger(n)&&n>=0&&n<=3970)memoryBest[mode]=Math.max(memoryBest[mode],n);}catch{}return memoryBest[mode];}
  function saveBest(){const mode=difficulty.value;if(state.score>loadBest(mode)){memoryBest[mode]=state.score;try{localStorage.setItem(prefix+mode,String(state.score));}catch{}}}
  let state=E.create(), phase='ready', timer=null;
  const cell=canvas.width/E.SIZE;
  function draw(){
    ctx.fillStyle='#0b150e';ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle='#17281b';
    for(let y=0;y<E.SIZE;y++)for(let x=0;x<E.SIZE;x++)ctx.fillRect(x*cell+1,y*cell+1,cell-2,cell-2);
    if(state.food){const {x,y}=state.food;ctx.fillStyle='#ffb26e';ctx.beginPath();ctx.arc((x+.5)*cell,(y+.5)*cell,cell*.28,0,Math.PI*2);ctx.fill();}
    state.snake.forEach((p,i)=>{ctx.fillStyle=i===0?'#d9ff9d':'#83be55';ctx.fillRect(p.x*cell+2,p.y*cell+2,cell-4,cell-4);});
    const h=state.snake[0],cx=(h.x+.5)*cell,cy=(h.y+.5)*cell;ctx.fillStyle='#253719';
    if(state.direction==='left'||state.direction==='right'){const dx=state.direction==='left'?-5:5;ctx.fillRect(cx+dx-1,cy-5,3,3);ctx.fillRect(cx+dx-1,cy+2,3,3);}else{const dy=state.direction==='up'?-5:5;ctx.fillRect(cx-5,cy+dy-1,3,3);ctx.fillRect(cx+2,cy+dy-1,3,3);}
  }
  function updateScore(){ $('score').textContent=String(state.score).padStart(3,'0');$('best').textContent=String(loadBest(difficulty.value)).padStart(3,'0');$('length').textContent=String(state.snake.length).padStart(2,'0'); }
  function stop(){if(timer!==null){clearInterval(timer);timer=null;}}
  function ui(){
    const labels={ready:['READY TO PLAY','Go for a high score.','Collect the glowing food and stay inside the grid.','Ready'],running:['','','','Playing'],paused:['TAKE A BREAK','Paused','Resume whenever you are ready.','Paused'],lost:['ROUND OVER','Game over.','Final score: '+state.score+'. Start a new round to try again.','Game over'],won:['GRID COMPLETE','You win!','You filled the whole board. Final score: '+state.score+'.','You win']};
    const l=labels[phase];$('overlay').hidden=phase==='running';$('overlay-kicker').textContent=l[0];$('overlay-title').textContent=l[1];$('overlay-text').textContent=l[2];$('status').textContent=l[3];
    start.disabled=phase==='running';start.textContent=phase==='paused'?'Resume game':phase==='lost'||phase==='won'?'Play again':'Start game';pause.disabled=phase!=='running';difficulty.disabled=phase==='running'||phase==='paused';
    updateScore();draw();
  }
  function tick(){if(phase!=='running')return;state=E.step(state);saveBest();if(state.outcome){stop();phase=state.outcome;ui();start.focus();}else{updateScore();draw();}}
  function run(){if(phase==='running')return;if(phase==='lost'||phase==='won')state=E.create();phase='running';stop();timer=setInterval(tick,1000/speeds[difficulty.value]);ui();pause.focus();}
  function halt(moveFocus=true){if(phase!=='running')return;stop();phase='paused';ui();if(moveFocus)start.focus();}
  function reset(){stop();state=E.create();phase='ready';ui();}
  function direction(dir){if(phase==='running')state=E.turn(state,dir);}
  start.addEventListener('click',run);pause.addEventListener('click',()=>halt());restart.addEventListener('click',reset);difficulty.addEventListener('change',reset);
  document.querySelectorAll('[data-dir]').forEach(b=>b.addEventListener('click',()=>direction(b.dataset.dir)));
  const keys={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',w:'up',s:'down',a:'left',d:'right'};
  document.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.target.closest('select,input,textarea,[contenteditable]'))return;const key=e.key.length===1?e.key.toLowerCase():e.key;if(Object.hasOwn(keys,key)&&phase==='running'){e.preventDefault();direction(keys[key]);}else if(key===' '&&!e.repeat&&!e.target.closest('button,a')){e.preventDefault();if(phase==='running')halt();else run();}});
  let pointer=null;
  canvas.addEventListener('pointerdown',e=>{if(!e.isPrimary)return;pointer={x:e.clientX,y:e.clientY,id:e.pointerId};canvas.setPointerCapture(e.pointerId);});
  canvas.addEventListener('pointerup',e=>{if(!pointer||pointer.id!==e.pointerId)return;const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;pointer=null;if(Math.max(Math.abs(dx),Math.abs(dy))<18)return;direction(Math.abs(dx)>Math.abs(dy)?dx>0?'right':'left':dy>0?'down':'up');});
  canvas.addEventListener('pointercancel',()=>{pointer=null;});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)halt(false);});
  ui();
})();
````

### `snake/engine.js`

SHA-256: `d5978d6cb59dc1572643ede4bab0b5a4d8b2f7a8cd5e2ab9ad15139942a06d58`

````javascript
/* Pure game rules, shared by the browser and Node tests. */
(function (root) {
  'use strict';
  const SIZE = 20;
  const DIRECTIONS = Object.freeze({up:{x:0,y:-1},down:{x:0,y:1},left:{x:-1,y:0},right:{x:1,y:0}});
  const same = (a,b) => a.x===b.x && a.y===b.y;
  function foodFor(snake, rng=Math.random) {
    const occupied = new Set(snake.map(p=>p.y*SIZE+p.x));
    const free=[];
    for(let i=0;i<SIZE*SIZE;i++) if(!occupied.has(i)) free.push(i);
    if(!free.length) return null;
    const i=free[Math.min(free.length-1,Math.max(0,Math.floor(rng()*free.length)))];
    return {x:i%SIZE,y:Math.floor(i/SIZE)};
  }
  function create(rng=Math.random) {
    const snake=[{x:10,y:10},{x:9,y:10},{x:8,y:10}];
    return {snake, direction:'right', queue:[], food:foodFor(snake,rng), score:0, outcome:null};
  }
  function turn(state, next) {
    if(state.outcome || !Object.hasOwn(DIRECTIONS,next) || state.queue.length>=2) return state;
    const last=state.queue.at(-1)||state.direction;
    const a=DIRECTIONS[last],b=DIRECTIONS[next];
    if(next===last || (a.x+b.x===0 && a.y+b.y===0)) return state;
    return {...state,queue:[...state.queue,next]};
  }
  function step(state,rng=Math.random) {
    if(state.outcome) return state;
    const direction=state.queue[0]||state.direction, delta=DIRECTIONS[direction];
    const head={x:state.snake[0].x+delta.x,y:state.snake[0].y+delta.y};
    const eating=state.food!==null && same(head,state.food);
    const body=eating?state.snake:state.snake.slice(0,-1);
    if(head.x<0||head.y<0||head.x>=SIZE||head.y>=SIZE||body.some(p=>same(p,head))) return {...state,outcome:'lost',queue:[]};
    const snake=[head,...body];
    const food=eating?foodFor(snake,rng):state.food;
    return {snake,direction,queue:state.queue.slice(1),food,score:state.score+(eating?10:0),outcome:food===null?'won':null};
  }
  const api=Object.freeze({SIZE,create,turn,step,foodFor});
  if(typeof module==='object' && module.exports) module.exports=api;
  else root.SnakeEngine=api;
})(typeof globalThis==='object'?globalThis:this);
````

### `snake/style.css`

SHA-256: `6b646cbf48b6acc15532fe9e2d7905c51d3b6ec309f26a1505504924838f0224`

````css
:root{color-scheme:dark;--bg:#0b1410;--panel:#131f18;--line:#304238;--text:#edf3e9;--muted:#adbfad;--accent:#c9f57b;--food:#ffb26e;font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;background:var(--bg);color:var(--text)}
*{box-sizing:border-box}body{margin:0;min-height:100vh;background:radial-gradient(ellipse at 15% 0%,#203a25 0%,transparent 50%),var(--bg)}button,select{font:inherit}button,select{color:var(--text);background:#202d23;border:1px solid #405345;border-radius:9px;padding:11px 13px;min-height:44px}button{cursor:pointer;font-weight:650}button:hover:not(:disabled){border-color:var(--accent);background:#2b3b2b}button:disabled,select:disabled{opacity:.48;cursor:not-allowed}button:focus-visible,select:focus-visible{outline:3px solid var(--accent);outline-offset:3px}.shell{max-width:1050px;margin:0 auto;padding:clamp(18px,4vw,48px)}.heading{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;margin-bottom:28px}.eyebrow,.chip,.stat-label,.game-footer,footer,.overlay-kicker{font:600 11px/1.5 ui-monospace,Consolas,monospace;letter-spacing:.12em;color:var(--muted)}.eyebrow{color:var(--accent);margin:0 0 10px}.dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--accent);margin-right:7px;box-shadow:0 0 12px #c9f57780}h1{font-size:clamp(50px,8vw,82px);line-height:.96;letter-spacing:-.065em;margin:0}h1 span{color:var(--accent)}.subtitle{margin:12px 0 0;color:var(--muted)}.chip{border:1px solid var(--line);border-radius:30px;padding:7px 12px;white-space:nowrap}.layout{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(230px,1fr);gap:20px;align-items:start}.game,.panel{border:1px solid var(--line);border-radius:16px;background:var(--panel);padding:clamp(12px,2vw,20px);box-shadow:0 16px 45px #0003}.scoreboard{display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;padding:0 0 17px}.scoreboard div{display:grid;gap:4px}.scoreboard strong{font:700 clamp(22px,4vw,34px)/1.2 ui-monospace,Consolas,monospace;color:var(--accent);font-variant-numeric:tabular-nums}.stat-label{font-size:10px}.arena{position:relative;overflow:hidden;border:1px solid #465a47;border-radius:10px;background:#0b150e;touch-action:none}canvas{display:block;width:100%;height:auto;aspect-ratio:1}.overlay{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px;background:#0a160ee8;pointer-events:none}.overlay[hidden]{display:none}.overlay-kicker{color:var(--accent)}.overlay h2{font-size:clamp(20px,3vw,32px);letter-spacing:-.035em;margin:12px 0 0}.overlay p{max-width:250px;color:var(--muted);font-size:14px;line-height:1.55}.game-footer{display:flex;justify-content:space-between;gap:10px;padding-top:14px;letter-spacing:.04em}.game-footer #status{color:var(--accent)}.panel h2{font-size:20px;margin:0 0 20px}.panel h3{font-size:15px;margin:0 0 12px}.panel label{font-size:13px;font-weight:650;color:var(--muted);display:block;margin-bottom:7px}.panel select{width:100%;font-size:14px}.actions{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}.primary{grid-column:1/-1;background:var(--accent);color:#192411;border-color:var(--accent)}.primary:hover:not(:disabled){background:#ddffab;color:#192411}.divider{height:1px;background:var(--line);margin:22px 0}.dpad{display:grid;grid-template:repeat(3,46px)/repeat(3,46px);gap:5px;justify-content:center}.dpad button{padding:0;font-size:23px;touch-action:manipulation}.up{grid-area:1/2}.left{grid-area:2/1}.center{grid-area:2/2;align-self:center;text-align:center;color:var(--muted)}.right{grid-area:2/3}.down{grid-area:3/2}.instructions,.note{font-size:13px;line-height:1.65;color:var(--muted)}.note{border-top:1px solid var(--line);padding-top:14px;margin-bottom:0;font-size:12px}footer{display:flex;justify-content:space-between;gap:12px;margin-top:24px;font-size:10px;letter-spacing:.05em}@media(max-width:690px){.layout{grid-template-columns:1fr}.heading{align-items:flex-start}.chip{font-size:9px}.panel{display:grid;grid-template-columns:1fr;gap:0}.shell{max-width:520px}footer{flex-wrap:wrap}.game-footer{font-size:10px}}@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto}}
````
