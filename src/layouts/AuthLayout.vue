<template>
  <div
    class="min-h-screen bg-bg-primary flex items-center justify-center relative overflow-hidden"
  >
    <!-- Background effect -->
    <div
      class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+CjxwYXRoIGQ9Ik0wIDBoNDB2NDBIMHoiIGZpbGw9Im5vbmUiLz4KPHBhdGggZD0iTTAgMGg0MHY0MEgweiIgZmlsbD0ibm9uZSIvPgo8Y2lyY2xlIGN4PSIyMCIgY3k9IjIwIiByPSIxIiBmaWxsPSJyZ2JhKDAsMCwwLDAuMDUpIi8+Cjwvc3ZnPg==')] opacity-50"
    ></div>

    <div class="relative z-10 w-full max-w-md p-8 glass-card">
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-accent mb-2">ZOJ</h1>
        <p class="text-text-secondary">现代、清爽、专业的在线判题系统</p>
      </div>
      <router-view />
    </div>
  </div>
</template>

<script setup lang="ts"></script>
