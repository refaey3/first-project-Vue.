<template>
  <div class="over-lay">
    <div class="modal-container">
      <div class="header">
        <h3>Add_A_new_Task</h3>
        <div class="close" @click="$emit('close')">X</div>
      </div>
      <div class="body">
        <p>Task Title</p>
        <input type="text" v-model="taskTitle" />
      </div>
      <label class="category-label" for="cat">Category</label>
      <select name="cat" id="cat" v-model="category">
        <option value="work">Work</option>
        <option value="health">Health</option>
        <option value="personal">Personal</option>
        <option value="study">Study</option>
        <option value="other">Other</option>
      </select>
      <div class="time-parent">
        <input class="start-time" type="time" v-model="startTime" />
        <input class="end-time" type="time" v-model="endTime" />
      </div>
      <div class="footer">
        <button class="cancel" @click="$emit('close')">Cancel</button>
        <button class="add-task" @click="addTask">AddTask</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const category = ref("work");
const startTime = ref("");
const endTime = ref("");
const taskTitle = ref("");
const emit = defineEmits(["close", "add"]);
const addTask = () => {
  if (taskTitle.value.trim() === "") return;
  emit("add", {
    title: taskTitle.value,
    category: category.value,
    start: startTime.value,
    end: endTime.value,
    hour: parseInt(startTime.value.split(":")[0]),
  });
  taskTitle.value = "";
  category.value = "work";
  startTime.value = "";
  endTime.value = "";
};
</script>

<style scoped lang="scss">
.over-lay {
  position: fixed;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  background-color: rgb(0 0 0 / 50%);
  z-index: 1000;
}
.modal-container {
  position: fixed;
  transform: translate(-50%, -50%);
  top: 50%;
  left: 50%;
  z-index: 1001;
  border: 3px solid #ddd;
  background-color: #fff;
  padding: 20px;
  width: 500px;
  height: 500px;
  max-width: 100%;
  border-radius: 15px;
}
.header {
  border-bottom: 1px solid #333;
  display: flex;
  justify-content: space-between;
  .close {
    cursor: pointer;
    width: 30px;
    height: 30px;
    border: 2px solid black;
    border-radius: 50%;
    text-align: center;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}
.body {
  margin-top: 30px;
  p {
    font-size: 25px;
    color: #777;
    font-weight: bold;
  }
}
.body input {
  width: 96%;
  height: 51px;
  margin-top: 13px;
  outline: none;
  border: 1px solid #ddd;
  font-size: 25px;
  border-radius: 10px;
  font-weight: bold;
}
.category-label {
  position: relative;
  top: 14px;
  left: 23px;
  display: inline-block;
  font-size: 20px;
  color: #0a0909;
  font-weight: bold;
}
.footer {
  position: relative;
  top: 198px;
  left: 128px;
  display: flex;
  gap: 22px;
  width: 200px;
}
select {
  position: relative;
  top: 62px;
  width: 189px;
  height: 50px;
  border-radius: 52px;
  padding: 12px;
  font-size: 20px;
  color: #777;
  font-weight: bold;
  background-color: #f0f0f0;
  left: -85px;
  cursor: pointer;
}
.time-parent {
  position: relative;
  top: 105px;
  display: flex;
  justify-content: space-around;
  left: -12px;
}
.start-time {
  &:before {
    position: absolute;
    content: "Start Time";

    left: 28px;
    height: 11px;
    color: #777;
    top: -22px;
    font-size: 20px;
    @media (min-width: 600px) {
      left: 57px;
    }
  }
}
.end-time {
  &:before {
    position: absolute;
    content: "End Time";
    left: 196px;
    height: 11px;
    color: #777;
    top: -22px;
    font-size: 20px;
    @media (min-width: 600px) {
      left: 286px;
    }
  }
}
.footer .cancel {
  border: none;
  border-radius: 10px;
  width: 85px;
  height: 30px;
  cursor: pointer;
  color: white;
  background-color: red;
}
.footer .add-task {
  border: none;
  border-radius: 10px;
  width: 85px;
  height: 30px;
  cursor: pointer;
  color: white;
  background-color: purple;
}
</style>
