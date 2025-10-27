<template>
  <div class="task-body">
    <TaskItem
      :title="task.title"
      :category="task.category"
      :start="task.start"
      :end="task.end"
      v-model:done="task.done"
      @delete="$emit('del')"
    />
  </div>
</template>

<script setup lang="ts">
import TaskItem from "./TaskItem.vue";

defineProps(["task"]);
defineEmits(["del"]);
</script>

<style scoped lang="scss">
.task-body {
  padding: 15px;
  display: flex;
  justify-content: space-between;
  border: 1px solid #77777773;
  margin: 35px;
  border-radius: 3px;
  border-left: 7px solid orange;
  align-items: center;
  position: relative;
  font-weight: bold;
}
</style>
