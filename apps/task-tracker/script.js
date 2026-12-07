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
