<template>
  <div
    class="fixed top-0 right-0 h-full w-80 bg-bg-primary/95 backdrop-blur border-l border-glass-border shadow-2xl transform transition-transform duration-300 z-50 flex flex-col"
    :class="visible ? 'translate-x-0' : 'translate-x-full'"
  >
    <div
      class="p-4 border-b border-glass-border flex justify-between items-center"
    >
      <h3 class="font-bold text-lg">判题进度</h3>
      <button
        @click="$emit('close')"
        class="text-text-secondary hover:text-text-primary"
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
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
      </button>
    </div>

    <div class="flex-1 p-6 overflow-y-auto">
      <div
        class="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-glass-border before:to-transparent"
      >
        <!-- Step 1: Upload -->
        <div
          class="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
        >
          <div
            class="flex items-center justify-center w-10 h-10 rounded-full border-4 border-bg-primary bg-accent text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" x2="12" y1="3" y2="15" />
            </svg>
          </div>
          <div
            class="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-lg border border-glass-border bg-bg-card shadow"
          >
            <div class="flex items-center justify-between space-x-2 mb-1">
              <div class="font-bold text-text-primary">代码上传</div>
            </div>
            <div class="text-sm text-text-secondary">已提交至判题队列</div>
          </div>
        </div>

        <!-- Step 2: Judging -->
        <div
          class="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
          :class="{ 'is-active': status >= 1 }"
        >
          <div
            class="flex items-center justify-center w-10 h-10 rounded-full border-4 border-bg-primary shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 transition-colors"
            :class="
              status >= 1
                ? 'bg-accent text-white'
                : 'bg-bg-card text-text-muted'
            "
          >
            <svg
              v-if="status === 1"
              class="animate-spin"
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M21 12a9 9 0 1 1-6.219-8.56" />
            </svg>
            <svg
              v-else
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <circle cx="12" cy="12" r="3" />
              <path
                d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"
              />
            </svg>
          </div>
          <div
            class="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-lg border border-glass-border bg-bg-card shadow transition-opacity"
            :class="status >= 1 ? 'opacity-100' : 'opacity-50'"
          >
            <div class="font-bold text-text-primary mb-1">编译与执行</div>
            <div class="text-sm text-text-secondary">
              {{
                status === 1
                  ? "正在执行测试用例..."
                  : status > 1
                  ? "执行完毕"
                  : "等待执行"
              }}
            </div>
          </div>
        </div>

        <!-- Step 3: Result -->
        <div
          class="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
          :class="{ 'is-active': status >= 2 }"
        >
          <div
            class="flex items-center justify-center w-10 h-10 rounded-full border-4 border-bg-primary shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 transition-colors"
            :class="getResultColorClass()"
          >
            <svg
              v-if="status >= 2 && isSuccess"
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
            <svg
              v-else-if="status >= 2 && !isSuccess"
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <line x1="18" x2="6" y1="6" y2="18" />
              <line x1="6" x2="18" y1="6" y2="18" />
            </svg>
            <svg
              v-else
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4" />
              <path d="M14 2v4a2 2 0 0 0 2 2h4" />
              <path d="M3 15h6" />
              <path d="M3 18h6" />
            </svg>
          </div>
          <div
            class="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-lg border border-glass-border bg-bg-card shadow transition-opacity"
            :class="status >= 2 ? 'opacity-100' : 'opacity-50'"
          >
            <div class="font-bold text-text-primary mb-1">判题结果</div>
            <div
              v-if="status >= 2"
              class="text-sm font-medium"
              :class="isSuccess ? 'text-success' : 'text-error'"
            >
              {{ judgeInfo?.message || "Unknown" }}
            </div>
            <div v-else class="text-sm text-text-secondary">等待结果</div>
          </div>
        </div>
      </div>

      <!-- Result Details -->
      <div
        v-if="status >= 2 && judgeInfo"
        class="mt-8 p-4 bg-bg-card rounded-lg border border-glass-border"
      >
        <h4 class="font-medium mb-3 text-text-primary">执行详情</h4>
        <div class="grid grid-cols-2 gap-4 text-sm">
          <div>
            <div class="text-text-secondary mb-1">时间消耗</div>
            <div class="font-mono">{{ judgeInfo.time || 0 }} ms</div>
          </div>
          <div>
            <div class="text-text-secondary mb-1">内存消耗</div>
            <div class="font-mono">{{ judgeInfo.memory || 0 }} KB</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

const props = defineProps({
  visible: {
    type: Boolean,
    default: false,
  },
  status: {
    type: Number,
    default: 0, // 0: waiting, 1: judging, 2: completed, 3: failed
  },
  judgeInfo: {
    type: Object,
    default: () => null,
  },
});

defineEmits(["close"]);

const isSuccess = computed(() => {
  return props.judgeInfo?.message === "Accepted";
});

const getResultColorClass = () => {
  if (props.status < 2) return "bg-bg-card text-text-muted";
  if (props.status === 3) return "bg-error text-white";
  return isSuccess.value ? "bg-success text-white" : "bg-error text-white";
};
</script>
