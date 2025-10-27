<template>
  <div class="progress">
    <div class="header">Today's Progress</div>
    <div class="pending">
      Completed: {{ completed }} | Pending: {{ pending }}
    </div>
    <div class="total">Total : {{ total }}</div>
  </div>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps(["tasks"]);

const pending = computed(() => props.tasks.filter((t) => !t.done).length);
const completed = computed(() => props.tasks.filter((t) => t.done).length);
const total = computed(() => props.tasks.length);
</script>

<style scoped>
.progress {
  background-color: #fff;
  border-radius: 10px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  height: 180px;
}
.header {
  font-size: 20px;
  color: #333;
  margin-bottom: 10px;
  background-color: hsl(194.21deg 86.36% 56.86%);
  padding: 10px;
}
.pending {
  font-size: 16px;
  color: #777;
  padding: 20px;
}
.total {
  font-size: 16px;
  color: #777;
  padding: 20px;
}
</style>
