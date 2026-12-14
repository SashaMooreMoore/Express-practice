<template>
  <form @submit.prevent="onSubmit">
    <input v-model="title" placeholder="Новая задача..." />
    <button type="submit">Добавить</button>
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
