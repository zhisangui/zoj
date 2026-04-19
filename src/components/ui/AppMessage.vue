<template>
  <TransitionGroup
    name="message"
    tag="div"
    class="fixed top-4 left-1/2 -translate-x-1/2 z-50 flex flex-col gap-2 pointer-events-none"
  >
    <div
      v-for="msg in messages"
      :key="msg.id"
      class="px-4 py-2 rounded-md shadow-lg flex items-center gap-2 pointer-events-auto transition-all duration-300"
      :class="[
        msg.type === 'success'
          ? 'bg-success/10 text-success border border-success/20'
          : '',
        msg.type === 'error'
          ? 'bg-error/10 text-error border border-error/20'
          : '',
        msg.type === 'warning'
          ? 'bg-warning/10 text-warning border border-warning/20'
          : '',
        msg.type === 'info'
          ? 'bg-accent/10 text-accent border border-accent/20'
          : '',
        'backdrop-blur-md',
      ]"
    >
      <svg
        v-if="msg.type === 'success'"
        class="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M5 13l4 4L19 7"
        ></path>
      </svg>
      <svg
        v-else-if="msg.type === 'error'"
        class="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M6 18L18 6M6 6l12 12"
        ></path>
      </svg>
      <svg
        v-else-if="msg.type === 'warning'"
        class="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
        ></path>
      </svg>
      <svg
        v-else
        class="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        ></path>
      </svg>
      <span class="text-sm font-medium">{{ msg.content }}</span>
    </div>
  </TransitionGroup>
</template>

<script setup lang="ts">
import { ref } from "vue";

export interface MessageItem {
  id: number;
  content: string;
  type: "success" | "error" | "warning" | "info";
  duration?: number;
}

const messages = ref<MessageItem[]>([]);
let seed = 0;

const add = (msg: Omit<MessageItem, "id">) => {
  const id = seed++;
  const duration = msg.duration || 3000;

  messages.value.push({ ...msg, id });

  if (duration > 0) {
    setTimeout(() => {
      remove(id);
    }, duration);
  }
};

const remove = (id: number) => {
  const index = messages.value.findIndex((m) => m.id === id);
  if (index !== -1) {
    messages.value.splice(index, 1);
  }
};

defineExpose({
  add,
  remove,
});
</script>

<style scoped>
.message-enter-active,
.message-leave-active {
  transition: all 0.3s ease;
}
.message-enter-from {
  opacity: 0;
  transform: translateY(-20px);
}
.message-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
</style>
