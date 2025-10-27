<script setup>
import NavBar from "./components/common/NavBar.vue";
import { RouterView } from "vue-router";
</script>

<template>
  <div class="app">
    <NavBar />
    <h2 class="header">TodoList With Vue.</h2>
    <RouterView />
  </div>
</template>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.app {
  background: #eee;
  min-height: 100vh;
  font-family: "Segoe UI", sans-serif;
}

.header {
  margin: 20px auto;
  color: #373796;
  text-align: center;
  font-size: 2rem;
}
</style>
