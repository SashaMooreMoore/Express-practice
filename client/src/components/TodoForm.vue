<template>
  <form @submit.prevent="onSubmit" class="form">
    <input v-model="title" placeholder="Новая задача..." />
    <button type="submit" class="add-btn">Добавить</button>
  </form>
</template>

<script setup>
import { ref } from 'vue';

const emit = defineEmits(['add']);
const title = ref('');

function onSubmit() {
  const trimmed = title.value.trim();
  if (!trimmed) return;

  emit('add', trimmed);   // ← шлём наверх в App
  title.value = '';
}
</script>

<style scoped>
.add-btn {
  padding: 8px 16px;
  border: none;
  border-radius: 6px;
  background-color: #3498db;
  color: white;
  cursor: pointer;
  transition: background-color 0.3s ease;
  /* animation: pulse 2s infinite; */
}

.add-btn:hover {
  background-color: #2980b9;
}

@keyframes pulse {
  0%   { box-shadow: 0 0 0 0 rgba(52, 152, 219, 0.7); }
  70%  { box-shadow: 0 0 0 10px rgba(52, 152, 219, 0); }
  100% { box-shadow: 0 0 0 0 rgba(52, 152, 219, 0); }
}

.form{
  background-color: bisque;
}
</style>