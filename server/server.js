import express from 'express';
import todosRouter from './routes/todos.js';
import usersRouter from './routes/users.js';
import { logger } from './middleware/logger.js';
import { requestTime } from './middleware/requestTime.js';
import { errorHandler } from './middleware/errorHandler.js';
import { notFound } from './middleware/notFound.js';
import cors from 'cors';


const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.static('public'));

// Подключаем встроенный middlewear, который парсит json
app.use(express.json());

app.use(logger);

app.use(requestTime);

app.use('/todos', todosRouter);
app.use('/users', usersRouter);


app.get('/hello', (req, res) => {
    res.send('Привет, это мой первый сервер на express');
});

app.get('/forbidden', (req, res, next) => {
    const err = new Error('Доступ запрещён');
    err.status = 403;
    next(err);
});

app.get('/boom', (req, res, next) => {
    const err = new Error('Тестовая ошибка');
    err.status = 500;
    next(err);
});

app.use(notFound);

app.use(errorHandler);


app.listen(PORT, () => {
    console.log(`Сервер запущен: http://localhost:${PORT}`);
});