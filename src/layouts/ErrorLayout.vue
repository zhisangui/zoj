<template>
  <div
    class="min-h-screen bg-bg-primary flex items-center justify-center text-center"
  >
    <div class="glass-card p-12 max-w-lg">
      <h1 class="text-6xl font-bold text-error mb-4">
        <slot name="code">404</slot>
      </h1>
      <p class="text-xl text-text-secondary mb-8">
        <slot name="message">页面未找到</slot>
      </p>
      <router-link to="/" class="btn-primary"> 返回首页 </router-link>
    </div>
  </div>
</template>

<script setup lang="ts"></script>
