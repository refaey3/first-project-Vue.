<template>
  <div class="the-task">
    <input type="checkbox" v-model="localDone" />
    <div class="task-info" :class="{ done: localDone }">{{ title }}</div>
    <div class="category" :class="categoryClass">{{ category }}</div>
    <div class="task-time">{{ startTime }} - {{ endTime }}</div>
  </div>
  <div class="trash" @click="$emit('delete')">
    <i class="fa-solid fa-trash"></i>
  </div>
</template>

<script setup>
import { ref, watch, computed } from "vue";
const props = defineProps(["title", "done", "category", "start", "end"]);
const emit = defineEmits(["delete", "update:done"]);
const localDone = ref(props.done);
watch(localDone, (newval) => {
  emit("update:done", newval);
});
const categoryClass = computed(() => {
  switch (props.category) {
    case "study":
      return "study-cat";
    case "health":
      return "health-cat";
    case "personal":
      return "personal-cat";
    case "work":
      return "work-cat";
    default:
      return "other-cat";
  }
});

const startTime = props.start;
const endTime = props.end;
</script>

<style scoped lang="scss">
.the-task {
  display: flex;
  gap: 10px;
}
.the-task input {
  width: 20px;
  height: 20px;
  cursor: pointer;
}
.the-task .task-info {
  text-decoration: none;
  color: black;
}
.task-info.done {
  text-decoration: line-through;
  color: gray;
  transition: 0.2s;
}
.category {
  background-color: hsl(120, 60%, 90%);
  padding: 3px 5px;
  border-radius: 3px;
  font-size: 11px;
  position: absolute;
  bottom: 0;
  right: 64px;
  width: 52px;
  text-align: center;
}
.study-cat {
  background-color: yellow;
}
.health-cat {
  background-color: blue;
}
.personal-cat {
  background-color: green;
}
.work-cat {
  background-color: orange;
}
.other-cat {
  background-color: gray;
}
.task-time {
  position: absolute;
  right: 123px;
  top: 50px;
  color: #777;
}
.trash {
  cursor: pointer;
  display: flex;
  gap: 20px;
  font-weight: bold;
  font-size: 15px;
}
.trash {
  svg {
    color: red;
    border: 1px red solid;
    padding: 13px 9px;
    border-radius: 5px;
    transition: 0.5s;
  }
}
.trash svg:hover {
  background: #ffe6e6;
  transform: scale(1.04);
}
</style>
