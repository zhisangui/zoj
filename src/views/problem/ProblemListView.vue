<template>
  <div class="problem-list">
    <h1 class="text-2xl font-bold text-accent mb-6">题库</h1>
    <div class="glass-card p-6">
      <div class="flex justify-between mb-4">
        <input
          v-model="searchParams.title"
          @keyup.enter="loadData"
          type="text"
          placeholder="搜索题目..."
          class="px-4 py-2 bg-bg-primary border border-glass-border rounded-md focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent text-text-primary w-64 transition-all"
        />
        <button @click="loadData" class="btn-primary">搜索</button>
      </div>
      <table class="w-full text-left border-collapse">
        <thead>
          <tr class="border-b border-glass-border text-text-secondary">
            <th class="py-3 px-4 font-medium">题号</th>
            <th class="py-3 px-4 font-medium">标题</th>
            <th class="py-3 px-4 font-medium">标签</th>
            <th class="py-3 px-4 font-medium">通过率</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="problem in problemList"
            :key="problem.id"
            class="border-b border-glass-border hover:bg-bg-card-hover transition-colors cursor-pointer"
            @click="goToProblem(problem.id!)"
          >
            <td class="py-3 px-4">{{ problem.id }}</td>
            <td class="py-3 px-4 text-accent hover:underline">
              {{ problem.title }}
            </td>
            <td class="py-3 px-4">
              <span
                v-for="tag in problem.tags"
                :key="tag"
                class="px-2 py-1 bg-bg-primary border border-glass-border rounded-md text-xs text-text-secondary mr-2"
              >
                {{ tag }}
              </span>
            </td>
            <td class="py-3 px-4">
              <div class="flex items-center gap-2">
                <div
                  class="w-full bg-glass-border rounded-full h-2.5 max-w-[100px]"
                >
                  <div
                    class="bg-accent h-2.5 rounded-full"
                    :style="{ width: `${getPassRate(problem)}%` }"
                  ></div>
                </div>
                <span class="text-xs text-text-secondary"
                  >{{ getPassRate(problem).toFixed(1) }}%</span
                >
              </div>
            </td>
          </tr>
          <tr v-if="problemList.length === 0">
            <td colspan="4" class="py-8 text-center text-text-secondary">
              暂无数据
            </td>
          </tr>
        </tbody>
      </table>

      <!-- Pagination -->
      <div class="mt-6 flex justify-end items-center gap-4" v-if="total > 0">
        <button
          :disabled="searchParams.current === 1"
          @click="changePage(searchParams.current - 1)"
          class="px-3 py-1 rounded bg-bg-primary border border-glass-border text-text-secondary disabled:opacity-50 hover:text-text-primary hover:bg-bg-card-hover transition-colors"
        >
          上一页
        </button>
        <span class="text-sm text-text-secondary">
          {{ searchParams.current }} /
          {{ Math.ceil(total / searchParams.pageSize) }}
        </span>
        <button
          :disabled="searchParams.current * searchParams.pageSize >= total"
          @click="changePage(searchParams.current + 1)"
          class="px-3 py-1 rounded bg-bg-primary border border-glass-border text-text-secondary disabled:opacity-50 hover:text-text-primary hover:bg-bg-card-hover transition-colors"
        >
          下一页
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from "vue";
import { useRouter } from "vue-router";
import { QuestionControllerService } from "@/api/question/services/QuestionControllerService";
import type { QuestionVO } from "@/api/question/models/QuestionVO";
import { message } from "@/utils/message";

const router = useRouter();

const problemList = ref<QuestionVO[]>([]);
const total = ref(0);

const searchParams = reactive({
  current: 1,
  pageSize: 10,
  title: "",
});

const loadData = async () => {
  try {
    const res = await QuestionControllerService.listQuestionVoByPageUsingPost1(
      searchParams
    );
    if (res.code === 0 && res.data) {
      problemList.value = res.data.records || [];
      total.value = res.data.total || 0;
    } else {
      problemList.value = [];
      total.value = 0;
      message.error(res.message || "加载题库失败");
    }
  } catch (error: any) {
    console.error("Failed to fetch problems", error);
    problemList.value = [];
    total.value = 0;
    message.error(error.message || "加载题库异常");
  }
};

const changePage = (page: number) => {
  searchParams.current = page;
  loadData();
};

const getPassRate = (problem: QuestionVO) => {
  if (!problem.submitNum || problem.submitNum === 0) return 0;
  return ((problem.acceptNum || 0) / problem.submitNum) * 100;
};

const goToProblem = (id: number) => {
  router.push(`/problems/${id}`);
};

onMounted(() => {
  loadData();
});
</script>
