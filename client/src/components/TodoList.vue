<template>
  <ul>
    <TodoItem
      v-for="todo in todos"
      :key="todo.id"
      :todo="todo"
      @toggle="$emit('toggle', $event)"
      @delete="$emit('delete', $event)"
    />
  </ul>
  <p v-if="todos.length === 0">Задач пока нет</p>
</template>

<script setup>
import TodoItem from './TodoItem.vue';

defineProps({
  todos: { type: Array, required: true },
});

defineEmits(['toggle', 'delete']);
</script>
