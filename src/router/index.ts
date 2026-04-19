import { createRouter, createWebHistory, RouteRecordRaw } from "vue-router";
import { useUserStore } from "@/stores/useUserStore";

const routes: Array<RouteRecordRaw> = [
  {
    path: "/",
    component: () => import("@/layouts/MainLayout.vue"),
    children: [
      {
        path: "",
        name: "Dashboard",
        component: () => import("@/views/HomeView.vue"),
      },
      {
        path: "problems",
        name: "Problems",
        component: () => import("@/views/problem/ProblemListView.vue"),
      },
      {
        path: "submissions",
        name: "Submissions",
        component: () => import("@/views/problem/SubmissionListView.vue"),
      },
      {
        path: "ranking",
        name: "Ranking",
        component: () => import("@/views/user/RankingView.vue"),
      },
      {
        path: "profile",
        name: "Profile",
        component: () => import("@/views/profile/ProfileView.vue"),
        meta: { requiresAuth: true },
      },
      {
        path: "profile/settings",
        name: "ProfileSettings",
        component: () => import("@/views/profile/SettingsView.vue"),
        meta: { requiresAuth: true },
      },
      {
        path: "admin/problems",
        name: "AdminProblems",
        component: () => import("@/views/admin/AdminProblemListView.vue"),
        meta: { requiresAuth: true, requiresAdmin: true },
      },
      {
        path: "admin/problems/create",
        name: "AdminProblemCreate",
        component: () => import("@/views/admin/AdminProblemEditView.vue"),
        meta: { requiresAuth: true, requiresAdmin: true },
      },
      {
        path: "admin/problems/:id/edit",
        name: "AdminProblemEdit",
        component: () => import("@/views/admin/AdminProblemEditView.vue"),
        meta: { requiresAuth: true, requiresAdmin: true },
      },
      {
        path: "admin/users",
        name: "AdminUsers",
        component: () => import("@/views/admin/AdminUserListView.vue"),
        meta: { requiresAuth: true, requiresAdmin: true },
      },
    ],
  },
  {
    path: "/problems/:id",
    component: () => import("@/layouts/ProblemLayout.vue"),
    children: [
      {
        path: "",
        name: "ProblemDetail",
        component: () => import("@/views/problem/ProblemDetailView.vue"),
        meta: { requiresAuth: true },
      },
    ],
  },
  {
    path: "/user",
    component: () => import("@/layouts/AuthLayout.vue"),
    children: [
      {
        path: "login",
        name: "Login",
        component: () => import("@/views/user/LoginView.vue"),
      },
      {
        path: "register",
        name: "Register",
        component: () => import("@/views/user/RegisterView.vue"),
      },
    ],
  },
  {
    path: "/403",
    name: "Forbidden",
    component: () => import("@/views/error/403View.vue"),
  },
  {
    path: "/:pathMatch(.*)*",
    name: "NotFound",
    component: () => import("@/views/error/404View.vue"),
  },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
});

let isFirstLoad = true;

router.beforeEach(async (to: any, from: any, next: any) => {
  const userStore = useUserStore();

  // Ensure user info is fetched on first load
  if (isFirstLoad) {
    isFirstLoad = false;
    await userStore.fetchLoginUser();
  }

  if (to.meta.requiresAuth && !userStore.isLoggedIn) {
    next({ name: "Login", query: { redirect: to.fullPath } });
  } else if (to.meta.requiresAdmin && !userStore.isAdmin) {
    next({ name: "Forbidden" });
  } else {
    next();
  }
});

export default router;
