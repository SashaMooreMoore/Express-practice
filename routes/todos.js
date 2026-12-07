import { Router } from 'express';

const router = Router();

const todos = [];
let nextId = 1;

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
    res.json(todos);
});

router.post('/', (req, res) => {
    const errors = validateTodo(req.body, { partial: false });
    if(errors.length > 0){
        return res.status(400).json({ errors });
    }

    const { title } = req.body;
    const task = {
        id: nextId++,
        title: title,
        done: false
    }

    todos.push(task);
    res.status(201).json(task);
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