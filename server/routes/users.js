import { Router } from 'express';
import db from '../db.js';
import { rowToTodo } from './todos.js';

const router = Router();

function validateUser(body, { partial= false } = {}){
    const errors = [];
    const { name, email } = body;

    if(partial === false){
        if(!name || !email){
        errors.push('Не заполнены обязательные поля');
        }
    }
    if(name !== undefined && typeof name !== 'string'){
        errors.push('Поле name должно быть строкой');
    }

    if(email !== undefined && typeof email !== 'string'){
        errors.push('email должен быть строкой');
    }

    if(email && email !== '' && !email.includes('@')){
        errors.push('email должен содержать символ - @');
    }

    if(email === ''){
        errors.push('email не может быть пустым');
    }

    return errors;
}

router.get('/', (req, res) => {
    const rows = db.prepare('SELECT * FROM users').all();
    res.json(rows);
});

router.get('/:id/todos', (req, res) => {
    const userId = Number(req.params.id);
    const user = db.prepare('SELECT * FROM users WHERE id = ?').get(userId);
    if(!user){
        return res.status(404).json({ error: "Пользователь с таким id не найден" });
    }

    const rows = db.prepare('SELECT * FROM todos WHERE user_id = ?').all(userId);
    res.json(rows.map(rowToTodo));
});

router.get('/:id', (req, res) => {
    const id = Number(req.params.id);
    const row = db.prepare('SELECT * FROM users WHERE id = ?').get(id);
    if(!row){
        return res.status(404).json({ error: 'Пользователь не найден' });
    }

    res.json(row);
});


router.post('/', (req, res) => {
    const errors = validateUser(req.body);
    if(errors.length > 0){
        return res.status(400).json({ errors });
    }

    const { name, email } = req.body;
    let result;

    try {
        result = db.prepare('INSERT INTO users (name, email) VALUES(?, ?)').run(name, email);
    } catch(err) {
        if(err.code === 'SQLITE_CONSTRAINT_UNIQUE') {
            return res.status(400).json({ error: 'email уже существует' });
        }
        throw err;
    }

    const rows = db.prepare('SELECT * FROM users WHERE id = ?').get(result.lastInsertRowid);
    
    res.status(201).json(rows);
});

router.delete('/:id', (req, res) => {
    const id = Number(req.params.id);
    const existing = db.prepare('SELECT * FROM users WHERE id = ?').get(id);
    if(!existing){
        return res.status(404).json({ error: 'Пользователь не найден' });
    }

    db.prepare('DELETE FROM users WHERE id = ?').run(id);
    res.status(204).end();
});

router.patch('/:id', (req, res) => {
    const id = Number(req.params.id);
    const existing = db.prepare('SELECT * FROM users WHERE id = ?').get(id);
    if(!existing){
        return res.status(404).json({ error: 'Пользователь не найден' });
    }

    const errors = validateUser(req.body, { partial: true });
    if(errors.length > 0){
        return res.status(400).json({ errors });
    }

    const fields = [];
    const values = [];
    const { name, email } = req.body;

    if(name !== undefined){
        fields.push('name = ?');
        values.push(name);
    }

    if(email !== undefined){
        fields.push('email = ?');
        values.push(email);
    }

    if(fields.length === 0){
        return res.json(existing);
    }

    // Update
    values.push(id);
    try {
        db.prepare(`UPDATE users SET ${fields.join(', ')} WHERE id = ?`).run(...values);
    }catch (err) {
        if(err.code === 'SQLITE_CONSTRAINT_UNIQUE') {
            return res.status(400).json({ error: 'email уже существует' });
        }
        throw err;
    }

    const updated = db.prepare('SELECT * FROM users WHERE id = ?').get(id);
    res.json(updated);

})


export default router;