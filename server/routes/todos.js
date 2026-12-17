import { Router } from 'express';
import db from '../db.js';

const router = Router();

// БД → API (0/1 → false/true)
function rowToTodo(row) {
    return { id: row.id, title: row.title, done: row.done === 1, user_id: row.user_id };
}

function validateTodo(body, { partial = false } = {}) {
    const errors = [];
    if (!partial && !body.title) {
        errors.push('title обязателен');
    }

    if (!partial && body.user_id === undefined) {
        errors.push('user_id обязателен');
    }

    if (body.title !== undefined && typeof body.title !== 'string') {
        errors.push('title должен быть строкой');
    }

    if (body.done !== undefined && typeof body.done !== 'boolean') {
        errors.push('done должен быть boolean'); rou
    }
    if (!partial && body.user_id !== undefined && typeof body.user_id !== 'number') {
        errors.push('user_id должен быть числом');
    }
    return errors;
}


router.get('/', (req, res) => {
    const rows = db.prepare('SELECT * FROM todos').all();
    res.json(rows.map(rowToTodo));
});

router.post('/', (req, res) => {
    const errors = validateTodo(req.body, { partial: false });
    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }

    const { title, user_id } = req.body;

    let result;
    try {
        result = db.prepare('INSERT INTO todos (title, done, user_id) VALUES(?, ?, ?)').run(title, 0, user_id);
    } catch (err) {
        if (err.code === 'SQLITE_CONSTRAINT_FOREIGNKEY') {
            return res.status(400).json({ error: 'Пользователь с таким user_id не существует' })
        }
        throw err;
    }
    const row = db.prepare('SELECT * FROM todos WHERE id = ?').get(result.lastInsertRowid);

    res.status(201).json(rowToTodo(row));
});

router.patch('/:id', (req, res) => {
    const errors = validateTodo(req.body, { partial: true });
    if (errors.length > 0) {
        return res.status(400).json({ errors });
    }

    const id = Number(req.params.id);
    const { title, done, user_id } = req.body;

    const existing = db.prepare('SELECT * FROM todos WHERE id = ?').get(id);
    if (!existing) {
        return res.status(404).json({ error: "Задача не найдена" });
    }

    if (user_id !== undefined) {
        return res.status(400).json({ error: "user_id менять нельзя" });
    }

    const fields = [];
    const values = [];
    if (title !== undefined) {
        fields.push('title = ?');
        values.push(title);
    }

    if (done !== undefined) {
        fields.push('done = ?');
        values.push(done ? 1 : 0);
    }

    if (fields.length === 0) {
        return res.json(rowToTodo(existing));
    }

    // Update
    values.push(id);
    db.prepare(`UPDATE todos SET ${fields.join(', ')} WHERE id = ?`).run(...values);

    // Читаем обновленную строку и возвращаем
    const updated = db.prepare('SELECT * FROM todos WHERE id = ?').get(id);
    res.json(rowToTodo(updated));
});

router.delete('/:id', (req, res) => {
    const id = Number(req.params.id);

    const existing = db.prepare('SELECT * FROM todos WHERE id = ?').get(id);
    if (!existing) {
        return res.status(404).json({ error: "Задача не найдена" });
    }

    db.prepare('DELETE FROM todos WHERE id = ?').run(id);
    res.status(204).end();
});

router.get('/:id', (req, res) => {
    const id = Number(req.params.id);
    const row = db.prepare('SELECT * FROM todos WHERE id = ?').get(id);
    if (!row) {
        return res.status(404).json({ error: "Задача не найдена" });
    }
    res.json(rowToTodo(row));
});


export default router;
export { rowToTodo };