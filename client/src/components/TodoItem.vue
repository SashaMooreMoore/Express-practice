<template>
  <li>
    <input
      type="checkbox"
      :checked="todo.done"
      @change="$emit('toggle', todo)"
    />
    <span :class="{ done: todo.done }">{{ todo.title }}</span>
    <button class="delete-btn" @click="$emit('delete', todo.id)">✕</button>
  </li>
</template>

<script setup>
defineProps({
  todo: { type: Object, required: true },
});

defineEmits(['toggle', 'delete']);
</script>

<style scoped>
@property --angle {
  syntax: '<angle>';
  initial-value: 0deg;
  inherits: false;
}

.delete-btn {
  position: relative;
  margin-left: 8px;
  padding: 80px 180px;
  border: 1px solid transparent;
  border-radius: 40px;
  background: transparent;
  color: #e74c3c;
  cursor: pointer;
  transition: border-color 0.3s ease, color 0.3s ease, background-color 0.3s ease;
  background: #d3b3b3;          /* тёмный фон кнопки */
  z-index: 0;
}

.delete-btn:hover {
  border-color: #e74c3c;
  background-color: rgba(147, 118, 115, 0.1);
}

.delete-btn::before {
  content: '';
  position: absolute;
  inset: -2px;                   /* выходим за границы кнопки */
  border-radius: inherit;
  background: conic-gradient(
    from var(--angle),
    transparent 0deg,
    #d6e73c 60deg,
    transparent 120deg
  );
  z-index: -1;
  animation: spin 2s linear infinite;
}

.delete-btn::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: #6a5959;           /* перекрываем центр, оставляя «искру» по краю */
  z-index: -1;
}

@keyframes spin {
  to { --angle: 360deg; }
}

li {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}

input[type="checkbox"] {
  cursor: pointer;
  width: 16px;
  height: 16px;
  transition: transform 0.2s ease;
}

input[type="checkbox"]:hover {
  transform: scale(1.1);
}

span {
  transition: color 0.3s ease, text-decoration-color 0.3s ease;
}

.done {
  text-decoration: line-through;
  color: gray;
}
</style>