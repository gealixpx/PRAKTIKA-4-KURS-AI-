// ToDo List — базовий рівень: тільки frontend, дані у localStorage
const STORAGE_KEY = 'todo-tasks';

const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const list = document.getElementById('task-list');
const empty = document.getElementById('empty');
const counter = document.getElementById('counter');

let tasks = loadTasks();

function loadTasks() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function addTask(text) {
  tasks.push({ id: Date.now().toString(), text, done: false });
  saveTasks();
  render();
}

function toggleTask(id) {
  const task = tasks.find(t => t.id === id);
  if (task) task.done = !task.done;
  saveTasks();
  render();
  if (task && task.done) celebrate(tasks.every(t => t.done));
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  render();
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
    checkbox.addEventListener('change', () => toggleTask(task.id));

    const span = document.createElement('span');
    span.className = 'text';
    span.textContent = task.text; // textContent захищає від XSS

    const del = document.createElement('button');
    del.className = 'delete';
    del.textContent = 'Видалити';
    del.addEventListener('click', () => deleteTask(task.id));

    li.append(checkbox, span, del);
    list.appendChild(li);
  });

  const doneCount = tasks.filter(t => t.done).length;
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

render();
