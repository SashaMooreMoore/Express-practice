<template>
  <li>
    <input
      type="checkbox"
      :checked="todo.done"
      @change="$emit('toggle', todo)"
    />
    <span :class="{ done: todo.done }">{{ todo.title }}</span>
    <button @click="$emit('delete', todo.id)">✕</button>
  </li>
</template>

<script setup>
defineProps({
  todo: { type: Object, required: true },
});

defineEmits(['toggle', 'delete']);
</script>