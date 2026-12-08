import { Router } from 'express';
import db from '../db.js';

const router = Router();

// БД → API (0/1 → false/true)
function rowToTodo(row) {
    return {id: row.id, title: row.title, done: row.done === 1};
}

// API → БД (false/true → 0/1)
function todoToRow(todo) {
    return {title: todo.title, done: todo.done ? 1 : 0};
}

function validateTodo(body, {partial = false} = {}){
    const errors = [];
    if(!partial && !body.title){
        errors.push('title обязателен');
    }

    if(body.title !== undefined && typeof body.title !== 'string'){
        errors.push('title должен быть строкой');
    }

    if(body.done !== undefined && typeof body.done !== 'boolean'){
        errors.push('done должен быть boolean');
    }
    return errors;
}


router.get('/', (req, res) => {
    const rows = db.prepare('SELECT * FROM todos').all();
    res.json(rows.map(rowToTodo));
});

router.post('/', (req, res) => {
    const errors = validateTodo(req.body, { partial: false });
    if(errors.length > 0){
        return res.status(400).json({ errors });
    }

    const { title } = req.body;

    const result = db.prepare('INSERT INTO todos (title, done) VALUES(?, ?)').run(title, 0);
    const row = db.prepare('SELECT * FROM todos WHERE id = ?').get(result.lastInsertRowid);

    res.status(201).json(row);
});

router.patch('/:id', (req, res) => {
    const errors = validateTodo(req.body, { partial: true });
    if(errors.length > 0){
        return res.status(400).json({ errors });
    }

    const id = Number(req.params.id);
    const { title, done }  = req.body;
    const task = todos.find(t => t.id === id);
        if(!task) {
            return res.status(404).json({ error: "Задача не найдена" });
    }
    if(title !== undefined)task.title = title;
    if(done !== undefined)task.done = done;
    
    res.json(task);
});

router.delete('/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = todos.findIndex(t => t.id === id);
    if(index === -1) {
            return res.status(404).json({ error: "Задача не найдена" });
        }
    todos.splice(index, 1);
    res.status(204).end();
});

router.get('/:id', (req, res) => {
    const id = Number(req.params.id);
    const task = todos.find(t => t.id === id);
    if (!task) {
        return res.status(404).json({ error: "Задача не найдена" });
    }
    res.json(task);
});


export default router;