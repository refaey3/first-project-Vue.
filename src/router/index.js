import { createRouter, createWebHistory } from "vue-router";
import Home from "@/pages/Home.vue";
import Schedule from "@/pages/Schedule.vue";
const routes = [
  { path: "/", component: Home },
  {
    path: "/Schedule",
    component: Schedule,
  },
];
const router = createRouter({
  history: createWebHistory(),
  routes,
});
export default router;
