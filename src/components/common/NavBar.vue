<template>
  <div class="nav">
    <div class="left">
      <i class="fa-solid fa-file"></i>
      DayFlow Planner
    </div>

    <div class="right">
      <ul>
        <li>
          <RouterLink to="/">
            Home <i class="fa-solid fa-house"></i>
          </RouterLink>
        </li>

        <li>
          <RouterLink to="/Schedule">
            Schedule <i class="fa-solid fa-clipboard-list"></i>
          </RouterLink>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from "vue-router";
</script>
