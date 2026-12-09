import { Router } from 'express';
import db from '../db.js';

const router = Router();

function validateUser(body, { partial= false } = {}){
    const errors = [];
    const { name, email } = body;

    if(!name || !email){
        errors.push('Не заполненны обязательные поля');
    }

    if(name !== undefined && typeof name !== 'string'){
        errors.push('Поле name должно быть строкой');
    }

    if(email !== undefined && typeof email !== 'string'){
        errors.push('email должен быть строкой');
    }

    if(email && ![...email].includes('@')){
        errors.push('email должен содержать символ - @');
    }

    return errors;
}

router.get('/', (req, res) => {
    const rows = db.prepare('SELECT * FROM users').all();
    res.json(rows);
});

router.get('/:id', (req, res) => {
    const id = req.params.id;
    const row = db.prepare('SELECT * FROM users WHERE id = ?').get(id);
    if(!row){
        return res.status(404).json({ error: 'Пользователь не найдет' });
    }

    res.json(row);
})

router.post('/', (req, res) => {
    const errors = validateUser(req.body);
    if(errors.length > 0){
        return res.status(400).json({ errors });
    }

    const { name, email } = req.body;
    const result = db.prepare('INSERT INTO users (name, email) VALUES(?, ?)').run(name, email);
    const rows = db.prepare('SELECT * FROM users WHERE id = ?').get(result.lastInsertRowid);
    
    res.status(201).json(rows);
});

router.delete('/:id', (req, res) => {
    const id = req.params.id;
    const existing = db.prepare('SELECT * FROM users WHERE id = ?').get(id);
    if(!existing){
        return res.status(404).json({ error: 'Пользователь не найден' });
    }

    db.prepare('DELETE FROM users WHERE id = ?').run(id);
    res.status(204).end();
});

router.patch('/:id', (req, res) => {
    const id = req.params.id;
    const existing = db.prepare('SELECT * FROM users WHERE id = ?').get(id);
    if(!existing){
        return res.status(404).json({ error: 'Пользователь не найден' });
    }
})


export default router;