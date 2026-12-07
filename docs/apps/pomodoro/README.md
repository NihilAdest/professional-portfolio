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
