<template>
  <div class="flex flex-col items-center justify-center h-full">
    <h1 class="text-6xl font-bold text-error mb-4">403</h1>
    <p class="text-xl text-text-secondary mb-8">抱歉，您没有权限访问此页面</p>
    <router-link
      to="/"
      class="px-6 py-2 bg-accent text-bg-primary rounded-md font-medium hover:bg-accent/90 transition-colors"
    >
      返回首页
    </router-link>
  </div>
</template>

<script setup lang="ts"></script>
