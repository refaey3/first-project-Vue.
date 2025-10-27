<template>
  <div class="container">
    <h3 class="header">Today's Schedule</h3>

    <div class="body">
      <div v-for="i in 24" :key="i" class="tasks">
        <p class="timer">{{ (i - 1).toString().padStart(2, '0') }}:00</p>

        <div class="task-cont" v-if="tasksForHour(i - 1).length">
          <div class="task">
            <p v-for="(task, index) in tasksForHour(i - 1)" :key="index">
              {{ task.title }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  tasks: {
    type: Array,
    default: () => [],
  },
});

const tasksForHour = (hour) => {
  return props.tasks.filter((task) => task.hour === hour);
};
</script>

<style scoped>
.container {
  background-color: white;
  border-radius: 15px;
  box-shadow: 0 10px 5px rgba(0, 0, 0, 0.1);
  width: 80%;
  margin: 20px auto;
  padding-bottom: 12px;
}

.header {
  padding: 30px 20px;
  color: #000;
  font-size: 25px;
  text-align: center;
}

.body {
  margin-inline: 30px;
}

.tasks {
  margin-top: 42px;
  display: flex;
  align-items: flex-start;
}

.timer {
  margin-right: 17px;
  position: relative;
  font-weight: bold;
}

.task-cont {
  position: relative;
  top: -19px;
}

.task {
  background-color: rgb(166, 226, 245);
  margin-top: 2px;
  width: fit-content;
  padding: 5px 26px;
  border-radius: 2px;
  transition: all 0.3s ease;
}

@media (max-width: 767px) {
  .container {
    width: 97%;
  }
}
</style>
