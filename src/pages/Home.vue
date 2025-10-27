<template>
  <div class="app-container">
    <TodoList v-model:tasks="tasks" />
    <ProgressBox :tasks="tasks" />
  </div>
</template>

<script setup>
import ProgressBox from "@/components/ProgressBox.vue";
import TodoList from "@/components/TodoList.vue";
import { ref } from "vue";
const tasks = ref([]);
</script>
<style scoped>
.app-container {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 20px;
  padding: 20px;
}
@media (max-width: 768px) {
  .app-container {
    grid-template-columns: 1fr;
  }
}
</style>
