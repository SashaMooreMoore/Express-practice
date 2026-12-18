<template>
  <h1>Todos</h1>

  <p v-if="store.error">Ошибка: {{ store.error }}</p>

  <TodoForm @add="onAdd" />
  <TodoList :todos="store.todos" @toggle="store.toggleTodo" @delete="store.deleteTodo" />
</template>

<script setup>
import { onMounted } from 'vue';
import TodoForm from './components/TodoForm.vue';
import TodoList from './components/TodoList.vue';
import { useTodosStore } from './stores/todos.js';

const store = useTodosStore();

function onAdd(title){
  store.addTodo(title, 2);
}

onMounted(() => {
  store.loadTodos();
});
</script>


<style scoped>

.template{
  background-color: bisque;
}

</style>