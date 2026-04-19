<template>
  <div
    class="h-screen bg-bg-primary text-text-primary flex flex-col overflow-hidden"
  >
    <header
      class="h-14 border-b border-glass-border bg-bg-primary/80 backdrop-blur flex items-center px-4 shrink-0 justify-between"
    >
      <router-link
        to="/problems"
        class="text-text-muted hover:text-accent flex items-center gap-2 w-32"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="m15 18-6-6 6-6" />
        </svg>
        返回题库
      </router-link>
      <div class="font-medium text-text-primary flex-1 text-center">
        在线做题
      </div>
      <div class="w-32 flex justify-end">
        <button
          @click="openCommandPalette"
          class="flex items-center justify-center w-8 h-8 text-text-secondary hover:text-accent hover:bg-bg-card-hover rounded-md transition-colors"
          title="搜索 (Ctrl+K)"
        >
          <Search class="w-4 h-4" />
        </button>
      </div>
    </header>
    <main class="flex-1 overflow-hidden">
      <router-view />
    </main>
    <CommandPalette ref="commandPaletteRef" />
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { Search } from "lucide-vue-next";
import CommandPalette from "@/components/ui/CommandPalette.vue";

const commandPaletteRef = ref<InstanceType<typeof CommandPalette> | null>(null);

const openCommandPalette = () => {
  commandPaletteRef.value?.openPalette();
};
</script>
