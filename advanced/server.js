// ToDo List — просунутий рівень: Express backend, збереження у файл data/tasks.json
const express = require('express');
const fs = require('fs/promises');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'tasks.json');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

async function readTasks() {
  try {
    return JSON.parse(await fs.readFile(DATA_FILE, 'utf8'));
  } catch (err) {
    if (err.code === 'ENOENT') return [];
    throw err;
  }
}

async function writeTasks(tasks) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(tasks, null, 2));
}

// Проста черга, щоб одночасні запити не псували файл
let queue = Promise.resolve();
const withLock = fn => (queue = queue.then(fn, fn));

// GET /api/tasks — отримати всі завдання
app.get('/api/tasks', async (req, res, next) => {
  try { res.json(await readTasks()); } catch (e) { next(e); }
});

// POST /api/tasks — додати завдання
app.post('/api/tasks', (req, res, next) => {
  const text = String(req.body.text || '').trim();
  if (!text) return res.status(400).json({ error: 'Текст завдання обов’язковий' });
  withLock(async () => {
    const tasks = await readTasks();
    const task = { id: Date.now().toString(), text: text.slice(0, 120), done: false };
    tasks.push(task);
    await writeTasks(tasks);
    res.status(201).json(task);
  }).catch(next);
});

// PATCH /api/tasks/:id — відмітити виконаним / невиконаним
app.patch('/api/tasks/:id', (req, res, next) => {
  withLock(async () => {
    const tasks = await readTasks();
    const task = tasks.find(t => t.id === req.params.id);
    if (!task) return res.status(404).json({ error: 'Завдання не знайдено' });
    task.done = typeof req.body.done === 'boolean' ? req.body.done : !task.done;
    await writeTasks(tasks);
    res.json(task);
  }).catch(next);
});

// DELETE /api/tasks/:id — видалити завдання
app.delete('/api/tasks/:id', (req, res, next) => {
  withLock(async () => {
    const tasks = await readTasks();
    const filtered = tasks.filter(t => t.id !== req.params.id);
    if (filtered.length === tasks.length) return res.status(404).json({ error: 'Завдання не знайдено' });
    await writeTasks(filtered);
    res.status(204).end();
  }).catch(next);
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Помилка сервера' });
});

app.listen(PORT, () => console.log(`Сервер запущено: http://localhost:${PORT}`));
