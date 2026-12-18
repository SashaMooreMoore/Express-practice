import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useTodosStore = defineStore('todos', () => {
    const todos = ref([]);
    const error = ref(null);

    async function loadTodos() {
        try {
            const res = await fetch('/todos');
            if (!res.ok) throw new Error('Не удалось загрузить задачи');
            todos.value = await res.json();
        } catch (err) {
            console.log('loadTodos: catch', err);
            if (err.name === 'TypeError' && err.message === 'Failed to fetch') {
                error.value = 'Не удалось связаться с сервером. Проверьте, запущен ли он'
            } else {
                error.value = err.message;
            }
        }
    }

    async function addTodo(title, userId) {
        const res = await fetch('/todos', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title, user_id: userId }),
        });

        if (!res.ok) {
            const data = await res.json();
            error.value = data.errors ? data.errors.join(', ') : data.error || 'Ошибка';
            return;
        }
        const created = await res.json();
        todos.value.push(created);
        error.value = null;
    }

    async function toggleTodo(todo) {
        const newDone = !todo.done;

        const res = await fetch(`/todos/${todo.id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ done: newDone }),
        });

        if (!res.ok) {
            const data = await res.json();
            error.value = data.errors ? data.errors.join(', ') : data.error || 'Ошибка';
            return;
        }

        const updated = await res.json();
        todo.done = updated.done;
    }

    async function deleteTodo(id) {
        const res = await fetch(`/todos/${id}`, {
            method: 'DELETE',
        });

        if (!res.ok) {
            const data = await res.json();
            error.value = data.errors ? data.errors.join(', ') : data.error || 'Ошибка';
            return;
        }

        todos.value = todos.value.filter(t => t.id !== id);
    }

    return { todos, error, loadTodos, addTodo, toggleTodo, deleteTodo }

});