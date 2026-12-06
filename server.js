import express from 'express';
import todosRouter from './routes/todos.js';
import usersRouter from './routes/users.js';

const app = express();
const PORT = 3000;

// Подключаем встроенный middlewear, который парсит json
app.use(express.json());

app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
    next();
});

app.use((req, res, next) => {
    res.set('X-Request-Time', new Date().toISOString());
    next();
});

app.use('/todos', todosRouter);
app.use('/users', usersRouter);

app.get((req, res) => {
    res.send('Привет, это мой первый сервер на express');
});


app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ msg: "Внутренняя ошибка сервера" });
});


app.listen(PORT, () => {
    console.log(`Сервер запущен: http://localhost:${PORT}`);
});