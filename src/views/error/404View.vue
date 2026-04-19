<template>
  <div class="flex flex-col items-center justify-center h-full">
    <h1 class="text-6xl font-bold text-warning mb-4">404</h1>
    <p class="text-xl text-text-secondary mb-8">抱歉，您访问的页面不存在</p>
    <router-link
      to="/"
      class="px-6 py-2 bg-accent text-bg-primary rounded-md font-medium hover:bg-accent/90 transition-colors"
    >
      返回首页
    </router-link>
  </div>
</template>

<script setup lang="ts"></script>
