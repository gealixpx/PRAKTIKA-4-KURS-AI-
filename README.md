# ToDo List

## Базовий рівень (папка `basic`)
Тільки frontend, з маскотом Бджолоконем 🐴🐝 (кінь пролітає екраном при виконанні завдання, а коли все зроблено — дощ із бджіл і меду). Відкрийте `basic/index.html` у браузері. Завдання зберігаються у localStorage.

## Просунутий рівень (папка `advanced`)
Frontend + backend (Node.js, Express). Завдання зберігаються у файлі `advanced/data/tasks.json`.

```bash
cd advanced
npm install
npm start
```
Відкрийте http://localhost:3000

### REST API
| Метод  | Шлях             | Опис                         |
|--------|------------------|------------------------------|
| GET    | /api/tasks       | отримати всі завдання        |
| POST   | /api/tasks       | додати завдання {text}       |
| PATCH  | /api/tasks/:id   | відмітити виконаним {done}   |
| DELETE | /api/tasks/:id   | видалити завдання            |
