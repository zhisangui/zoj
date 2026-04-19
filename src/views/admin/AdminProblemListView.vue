<template>
  <div class="admin-problem-list">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold text-accent">题目管理</h1>
      <router-link
        to="/admin/problems/create"
        class="btn-primary flex items-center gap-2"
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
          <line x1="12" x2="12" y1="5" y2="19" />
          <line x1="5" x2="19" y1="12" y2="12" />
        </svg>
        新建题目
      </router-link>
    </div>

    <div class="glass-card p-6">
      <div class="flex justify-between mb-4">
        <input
          v-model="searchParams.title"
          @keyup.enter="loadData"
          type="text"
          placeholder="搜索题目..."
          class="px-4 py-2 bg-bg-primary border border-glass-border rounded-md focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent text-text-primary w-64 transition-all"
        />
        <button @click="loadData" class="btn-secondary">搜索</button>
      </div>

      <table class="w-full text-left border-collapse">
        <thead>
          <tr class="border-b border-glass-border text-text-secondary">
            <th class="py-3 px-4 font-medium">ID</th>
            <th class="py-3 px-4 font-medium">标题</th>
            <th class="py-3 px-4 font-medium">标签</th>
            <th class="py-3 px-4 font-medium">创建时间</th>
            <th class="py-3 px-4 font-medium text-right">操作</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="problem in problemList"
            :key="problem.id"
            class="border-b border-glass-border hover:bg-bg-card-hover transition-colors"
          >
            <td class="py-3 px-4">{{ problem.id }}</td>
            <td class="py-3 px-4 font-medium">{{ problem.title }}</td>
            <td class="py-3 px-4">
              <span
                v-for="tag in problem.tags"
                :key="tag"
                class="px-2 py-1 bg-bg-primary border border-glass-border rounded-md text-xs text-text-secondary mr-2"
              >
                {{ tag }}
              </span>
            </td>
            <td class="py-3 px-4 text-sm text-text-secondary">
              {{ formatDate(problem.createTime) }}
            </td>
            <td class="py-3 px-4 text-right">
              <div class="flex justify-end gap-3">
                <router-link
                  :to="`/admin/problems/${problem.id}/edit`"
                  class="text-accent hover:underline text-sm"
                  >编辑</router-link
                >
                <button
                  @click="handleDelete(problem.id!)"
                  class="text-error hover:underline text-sm"
                >
                  删除
                </button>
              </div>
            </td>
          </tr>
          <tr v-if="problemList.length === 0">
            <td colspan="5" class="py-8 text-center text-text-secondary">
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
import { QuestionControllerService } from "@/api/question/services/QuestionControllerService";
import type { QuestionVO } from "@/api/question/models/QuestionVO";
import { message } from "@/utils/message";
import dayjs from "dayjs";

const problemList = ref<QuestionVO[]>([]);
const total = ref(0);

const searchParams = reactive({
  current: 1,
  pageSize: 10,
  title: "",
});

const loadData = async () => {
  try {
    // 管理员应该能看到所有题目，包括未发布的，所以这里应该调用 listQuestionByPageUsingPost
    // 但由于目前只有 listQuestionVoByPageUsingPost1 可用，我们先用这个
    const res = await QuestionControllerService.listQuestionVoByPageUsingPost1(
      searchParams
    );
    if (res.code === 0 && res.data) {
      problemList.value = res.data.records || [];
      total.value = res.data.total || 0;
    } else {
      problemList.value = [];
      total.value = 0;
      message.error(res.message || "加载题目列表失败");
    }
  } catch (error: any) {
    console.error("Failed to fetch problems", error);
    problemList.value = [];
    total.value = 0;
    message.error(error.message || "加载题目列表异常");
  }
};

const changePage = (page: number) => {
  searchParams.current = page;
  loadData();
};

const handleDelete = async (id: number) => {
  if (confirm("确定要删除该题目吗？")) {
    try {
      const res = await QuestionControllerService.deleteQuestionUsingPost({
        id,
      });
      if (res.code === 0) {
        message.success("删除成功");
        loadData();
      } else {
        message.error(res.message || "删除失败");
      }
    } catch (error: any) {
      message.error(error.message || "删除异常");
    }
  }
};

const formatDate = (dateStr?: string) => {
  if (!dateStr) return "--";
  return dayjs(dateStr).format("YYYY-MM-DD HH:mm");
};

onMounted(() => {
  loadData();
});
</script>
