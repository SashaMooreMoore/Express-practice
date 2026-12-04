import { Router } from "express";

const router = Router();

const todos = [];
let nextId = 1;


router.get('/', (req, res) => {
    res.json(todos);
});

router.post('/', (req, res) => {
    const title = req.body.title;
    if (!title) {
        return res.status(400).json({ msg: "Задача должна иметь заголовок" });
    }

    const task = {
        id: nextId++,
        title: title,
        done: false
    }

    todos.push(task);
    res.status(201).json(task);
});

router.patch('/:id', (req, res) => {
    const id = Number(req.params.id);
    const { title, done }  = req.body;
    const task = todos.find(t => t.id === id);
        if (!task) {
            return res.status(404).json({ error: "Задача не найдена" });
    }
    if(title !== undefined) task.title = title;
    if(done !== undefined) task.done = done;
    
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