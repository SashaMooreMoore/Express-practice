<template>
  <h1>Todos</h1>

  <p v-if="error">Ошибка: {{ error }}</p>

  <TodoForm @add="addTodo" />
  <TodoList :todos="todos" @toggle="toggleTodo" @delete="deleteTodo" />
</template>

<script setup>
import { ref, onMounted } from 'vue';
import TodoForm from './components/TodoForm.vue';
import TodoList from './components/TodoList.vue';

const todos = ref([]);
const error = ref(null);

async function loadTodos() {
  try {
    const res = await fetch('http://localhost:3000/todos');
    if (!res.ok) throw new Error('Не удалось загрузить задачи');
    todos.value = await res.json();
  } catch (err) {
    if(err.name === 'TypeError' && err.message === 'Failed to fetch'){
      error.value = 'Не удалось связаться с сервером. Проверьте, запущен ли он'
    } else {
      error.value = err.message;
    }
  }
}

async function addTodo(title) {
  const res = await fetch('http://localhost:3000/todos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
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

  const res = await fetch(`http://localhost:3000/todos/${todo.id}`, {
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
  const res = await fetch(`http://localhost:3000/todos/${id}`, {
    method: 'DELETE',
  });

  if (!res.ok) {
    const data = await res.json();
    error.value = data.errors ? data.errors.join(', ') : data.error || 'Ошибка';
    return;
  }

  todos.value = todos.value.filter(t => t.id !== id);
}

onMounted(loadTodos);
</script>
