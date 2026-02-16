import { createRouter, createWebHistory } from "vue-router";
import Login from "../views/Login.vue";
import Register from "../views/Register.vue";
import User from "../views/User.vue";
import Admin from "../views/Admin.vue";
import SuperAdmin from "../views/SuperAdmin.vue";
import { getUserRole } from "../auth/auth";
import Dashboard from "../views/Dashboard.vue";

const routes = [
  { path: "/", redirect: "/login" },
  { path: "/login", component: Login },
  { path: "/dashboard", component: Dashboard },
  { path: "/register", component: Register },
  { path: "/user", component: User, meta: { role: "ROLE_USER" } },
  { path: "/admin", component: Admin, meta: { role: "ROLE_ADMIN" } },
  { path: "/super-admin", component: SuperAdmin, meta: { role: "ROLE_SUPER_ADMIN" } }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

// Global Guard
router.beforeEach((to, from, next) => {
  if (!to.meta.role) return next();

  const role = getUserRole();

  if (!role) return next("/login");

  if (role === to.meta.role) {
    next();
  } else {
    alert("Access Denied");
    next("/login");
  }
});

export default router;
