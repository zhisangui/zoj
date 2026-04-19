<template>
  <div class="split-pane flex w-full h-full" ref="container">
    <div class="pane-left" :style="{ width: `${leftRatio * 100}%` }">
      <slot name="left"></slot>
    </div>
    <div
      class="resizer w-1 bg-glass-border hover:bg-accent cursor-col-resize transition-colors"
      @mousedown="startDrag"
    ></div>
    <div class="pane-right flex-1">
      <slot name="right"></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";

const props = defineProps({
  defaultRatio: {
    type: Number,
    default: 0.5,
  },
  minRatio: {
    type: Number,
    default: 0.2,
  },
  maxRatio: {
    type: Number,
    default: 0.8,
  },
});

const container = ref<HTMLElement | null>(null);
const leftRatio = ref(props.defaultRatio);
const isDragging = ref(false);

const startDrag = (e: MouseEvent) => {
  isDragging.value = true;
  document.addEventListener("mousemove", onDrag);
  document.addEventListener("mouseup", stopDrag);
  document.body.style.cursor = "col-resize";
  document.body.style.userSelect = "none";
};

const onDrag = (e: MouseEvent) => {
  if (!isDragging.value || !container.value) return;
  const containerRect = container.value.getBoundingClientRect();
  let newRatio = (e.clientX - containerRect.left) / containerRect.width;

  if (newRatio < props.minRatio) newRatio = props.minRatio;
  if (newRatio > props.maxRatio) newRatio = props.maxRatio;

  leftRatio.value = newRatio;
};

const stopDrag = () => {
  isDragging.value = false;
  document.removeEventListener("mousemove", onDrag);
  document.removeEventListener("mouseup", stopDrag);
  document.body.style.cursor = "";
  document.body.style.userSelect = "";
};

onUnmounted(() => {
  document.removeEventListener("mousemove", onDrag);
  document.removeEventListener("mouseup", stopDrag);
});
</script>

<style scoped>
.split-pane {
  overflow: hidden;
}
.pane-left,
.pane-right {
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
</style>
