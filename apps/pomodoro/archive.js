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
  statsEl.replaceChildren(); // remove the old statistics (no HTML parsing)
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
  daysEl.replaceChildren(); // remove the old day blocks (no HTML parsing)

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
