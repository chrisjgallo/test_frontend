const API = window.API_URL || 'http://localhost:4000';

const listEl = document.getElementById('list');
const emptyEl = document.getElementById('empty');
const statusEl = document.getElementById('status');
const formEl = document.getElementById('new-task');
const titleEl = document.getElementById('title');

function setStatus(state, text) {
  statusEl.dataset.state = state;
  statusEl.textContent = text;
}

async function api(path, options = {}) {
  const res = await fetch(API + path, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `${res.status} ${res.statusText}`);
  }
  return res.status === 204 ? null : res.json();
}

function render(tasks) {
  listEl.replaceChildren();
  emptyEl.hidden = tasks.length > 0;

  for (const task of tasks) {
    const li = document.createElement('li');
    li.className = task.done ? 'done' : '';

    const check = document.createElement('input');
    check.type = 'checkbox';
    check.checked = task.done;
    check.addEventListener('change', () => toggle(task, check.checked));

    const title = document.createElement('span');
    title.className = 'title';
    title.textContent = task.title;

    const remove = document.createElement('button');
    remove.className = 'remove';
    remove.type = 'button';
    remove.textContent = 'Delete';
    remove.addEventListener('click', () => destroy(task));

    li.append(check, title, remove);
    listEl.append(li);
  }
}

async function refresh() {
  try {
    const tasks = await api('/api/tasks');
    render(tasks);
    setStatus('ok', `${tasks.length} task${tasks.length === 1 ? '' : 's'}`);
  } catch (err) {
    setStatus('error', `API unreachable: ${err.message}`);
  }
}

async function toggle(task, done) {
  try {
    await api(`/api/tasks/${task.id}`, { method: 'PATCH', body: JSON.stringify({ done }) });
    await refresh();
  } catch (err) {
    setStatus('error', err.message);
  }
}

async function destroy(task) {
  try {
    await api(`/api/tasks/${task.id}`, { method: 'DELETE' });
    await refresh();
  } catch (err) {
    setStatus('error', err.message);
  }
}

formEl.addEventListener('submit', async (event) => {
  event.preventDefault();
  const title = titleEl.value.trim();
  if (!title) return;
  try {
    await api('/api/tasks', { method: 'POST', body: JSON.stringify({ title }) });
    titleEl.value = '';
    await refresh();
  } catch (err) {
    setStatus('error', err.message);
  }
});

refresh();
