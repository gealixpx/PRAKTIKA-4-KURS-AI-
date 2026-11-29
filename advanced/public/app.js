// ToDo List — просунутий рівень: frontend працює з backend через REST API
const API = '/api/tasks';

const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const list = document.getElementById('task-list');
const empty = document.getElementById('empty');
const counter = document.getElementById('counter');

let tasks = [];

async function api(url, options) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  if (!res.ok) throw new Error('Помилка запиту: ' + res.status);
  return res.status === 204 ? null : res.json();
}

function showError(message) {
  counter.textContent = message;
  counter.className = 'counter error';
}

async function loadTasks() {
  try {
    tasks = await api(API);
    render();
  } catch {
    showError('Не вдалося завантажити завдання. Перевірте, чи запущено сервер.');
  }
}

async function addTask(text) {
  try {
    tasks.push(await api(API, { method: 'POST', body: JSON.stringify({ text }) }));
    render();
  } catch { showError('Не вдалося додати завдання.'); }
}

async function toggleTask(task) {
  try {
    const updated = await api(`${API}/${task.id}`, {
      method: 'PATCH', body: JSON.stringify({ done: !task.done })
    });
    task.done = updated.done;
    render();
    if (task.done) celebrate(tasks.every(t => t.done));
  } catch { showError('Не вдалося оновити завдання.'); }
}

async function deleteTask(id) {
  try {
    await api(`${API}/${id}`, { method: 'DELETE' });
    tasks = tasks.filter(t => t.id !== id);
    render();
  } catch { showError('Не вдалося видалити завдання.'); }
}

function render() {
  list.innerHTML = '';
  tasks.forEach(task => {
    const li = document.createElement('li');
    li.className = 'task' + (task.done ? ' done' : '');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.done;
    checkbox.setAttribute('aria-label', 'Виконано: ' + task.text);
    checkbox.addEventListener('change', () => toggleTask(task));

    const span = document.createElement('span');
    span.className = 'text';
    span.textContent = task.text;

    const del = document.createElement('button');
    del.className = 'delete';
    del.textContent = 'Видалити';
    del.addEventListener('click', () => deleteTask(task.id));

    li.append(checkbox, span, del);
    list.appendChild(li);
  });

  const doneCount = tasks.filter(t => t.done).length;
  counter.className = 'counter';
  counter.textContent = tasks.length ? `Виконано ${doneCount} з ${tasks.length}` : '';
  empty.hidden = tasks.length > 0;
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  addTask(text);
  input.value = '';
  input.focus();
});

loadTasks();
