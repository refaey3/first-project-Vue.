<template>
  <div class="main">
    <AddTask @openModal="showModal = true" />
    <TasksBody
      v-for="(task, i) in props.tasks"
      :key="i"
      :task="task"
      @del="delteTask(i)"
    />
    <AddTaskModal v-if="showModal" @close="showModal = false" @add="addTask" />
  </div>
</template>
<script setup>
import { ref } from "vue";
import AddTask from "./AddTask.vue";
import TasksBody from "./TasksBody.vue";
import AddTaskModal from "./AddTaskModal.vue";
const showModal = ref(false);
const props = defineProps(["tasks"]);
const emit = defineEmits(["update:tasks"]);
const addTask = (task) => {
  emit("update:tasks", [...props.tasks, { ...task, done: false }]);
  showModal.value = false;
};

const delteTask = (index) => {
  const newTasks = props.tasks.filter((_, i) => index !== i);
  emit("update:tasks", newTasks);
};
</script>
<style scoped>
.main {
  background-color: #fff;
  border-radius: 6px;
  overflow: hidden;
  box-shadow: 0 10px 5px rgba(0, 0, 0, 0.1);
  position: relative;
  height: fit-content;
}
</style>
