<template>
  <router-view />
</template>

<script setup lang="ts">
import { onMounted } from "vue";

onMounted(() => {
  // User info is now fetched in router.beforeEach on first load
});
</script>

<style>
/* Global styles are handled by Tailwind CSS */
</style>
