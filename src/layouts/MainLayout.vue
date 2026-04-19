<template>
  <div class="min-h-screen bg-bg-primary text-text-primary flex flex-col">
    <header
      class="h-16 border-b border-glass-border bg-bg-primary/80 backdrop-blur flex items-center px-6"
    >
      <div class="text-xl font-bold text-accent">ZOJ</div>
      <nav class="ml-10 flex gap-6">
        <router-link to="/" class="hover:text-accent transition-colors"
          >首页</router-link
        >
        <router-link to="/problems" class="hover:text-accent transition-colors"
          >题库</router-link
        >
        <router-link
          to="/submissions"
          class="hover:text-accent transition-colors"
          >提交记录</router-link
        >
        <router-link
          v-if="userStore.isAdmin"
          to="/admin/problems"
          class="hover:text-accent transition-colors"
          >题目管理</router-link
        >
        <router-link
          v-if="userStore.isAdmin"
          to="/admin/users"
          class="hover:text-accent transition-colors"
          >用户管理</router-link
        >
      </nav>
      <div class="ml-auto flex items-center gap-4">
        <button
          @click="openCommandPalette"
          class="flex items-center gap-2 px-3 py-1.5 text-sm text-text-secondary bg-bg-primary border border-glass-border rounded-md hover:border-accent/50 transition-colors"
        >
          <Search class="w-4 h-4" />
          <span>搜索...</span>
          <kbd
            class="hidden sm:inline-block font-mono text-[10px] bg-bg-card-hover px-1.5 py-0.5 rounded border border-glass-border"
            >Ctrl K</kbd
          >
        </button>
        <template v-if="userStore.isLoggedIn">
          <router-link to="/profile" class="hover:text-accent">{{
            userStore.loginUser?.userName || "User"
          }}</router-link>
          <button
            @click="handleLogout"
            class="text-text-muted hover:text-error"
          >
            退出
          </button>
        </template>
        <template v-else>
          <router-link to="/user/login" class="hover:text-accent"
            >登录</router-link
          >
          <router-link to="/user/register" class="btn-primary"
            >注册</router-link
          >
        </template>
      </div>
    </header>
    <main class="flex-1 p-6">
      <router-view />
    </main>
    <CommandPalette ref="commandPaletteRef" />
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useUserStore } from "@/stores/useUserStore";
import { useRouter } from "vue-router";
import { Search } from "lucide-vue-next";
import CommandPalette from "@/components/ui/CommandPalette.vue";

const userStore = useUserStore();
const router = useRouter();
const commandPaletteRef = ref<InstanceType<typeof CommandPalette> | null>(null);

const handleLogout = async () => {
  await userStore.logout();
  router.push("/user/login");
};

const openCommandPalette = () => {
  commandPaletteRef.value?.openPalette();
};
</script>
