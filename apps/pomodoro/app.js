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
  taskList.replaceChildren(); // remove the old rows (no HTML parsing)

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
    // Built with elements and textContent, so task text is never parsed as HTML.
    const name = document.createElement("strong");
    name.textContent = task.text;
    currentTaskEl.replaceChildren("Working on: ", name);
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
