<template>
  <div class="header">
    <h4>Todays'Tasks</h4>
    <button class="add-button" @click="$emit('openModal')">+ Add Task</button>
  </div>
</template>

<script setup>
defineEmits(["openModal"]);
</script>
<style scoped lang="scss">
.header {
  background-color: hsl(214.29deg 91.3% 90.98%);
  padding: 15px;
  display: flex;
  justify-content: space-between;
}
h4 {
  font-size: 20px;
  color: #333;
  margin: 0;
}
.add-button {
  background-color: hsl(194.21deg 86.36% 56.86%);
  color: white;
  border: none;
  padding: 5px 10px;
  border-radius: 5px;
  cursor: pointer;
  transition: 0.5s;

  font-size: 17px;
  &:hover {
    background-color: hsl(194.21deg 86.36% 46.86%);
  }
}
</style>
