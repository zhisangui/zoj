<template>
  <div class="admin-problem-edit max-w-5xl mx-auto">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold text-accent">
        {{ isEdit ? "编辑题目" : "新建题目" }}
      </h1>
      <button @click="$router.back()" class="btn-secondary">返回列表</button>
    </div>

    <div class="glass-card p-8">
      <form @submit.prevent="handleSave" class="space-y-6">
        <!-- Basic Info -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label class="block text-sm font-medium text-text-secondary mb-2"
              >题目标题</label
            >
            <input
              v-model="form.title"
              type="text"
              required
              class="w-full px-4 py-2 bg-bg-primary border border-glass-border rounded-md focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent text-text-primary transition-all"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-text-secondary mb-2"
              >标签 (用逗号分隔)</label
            >
            <input
              v-model="tagsInput"
              type="text"
              placeholder="例如: 数组,动态规划"
              class="w-full px-4 py-2 bg-bg-primary border border-glass-border rounded-md focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent text-text-primary transition-all"
            />
          </div>
        </div>

        <!-- Judge Config -->
        <div>
          <h3
            class="text-lg font-medium text-text-primary mb-4 border-b border-glass-border pb-2"
          >
            判题配置
          </h3>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label class="block text-sm font-medium text-text-secondary mb-2"
                >时间限制 (ms)</label
              >
              <input
                v-model.number="form.judgeConfig.timeLimit"
                type="number"
                required
                class="w-full px-4 py-2 bg-bg-primary border border-glass-border rounded-md focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent text-text-primary transition-all"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-text-secondary mb-2"
                >内存限制 (KB)</label
              >
              <input
                v-model.number="form.judgeConfig.memoryLimit"
                type="number"
                required
                class="w-full px-4 py-2 bg-bg-primary border border-glass-border rounded-md focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent text-text-primary transition-all"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-text-secondary mb-2"
                >堆栈限制 (KB)</label
              >
              <input
                v-model.number="form.judgeConfig.stackLimit"
                type="number"
                required
                class="w-full px-4 py-2 bg-bg-primary border border-glass-border rounded-md focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent text-text-primary transition-all"
              />
            </div>
          </div>
        </div>

        <!-- Content -->
        <div>
          <label class="block text-sm font-medium text-text-secondary mb-2"
            >题目内容 (Markdown)</label
          >
          <textarea
            v-model="form.content"
            rows="10"
            required
            class="w-full px-4 py-2 bg-bg-primary border border-glass-border rounded-md focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent text-text-primary font-mono text-sm resize-y transition-all"
          ></textarea>
        </div>

        <!-- Answer -->
        <div>
          <label class="block text-sm font-medium text-text-secondary mb-2"
            >标准答案 (Markdown)</label
          >
          <textarea
            v-model="form.answer"
            rows="5"
            required
            class="w-full px-4 py-2 bg-bg-primary border border-glass-border rounded-md focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent text-text-primary font-mono text-sm resize-y transition-all"
          ></textarea>
        </div>

        <!-- Test Cases -->
        <div>
          <div
            class="flex justify-between items-center mb-4 border-b border-glass-border pb-2"
          >
            <h3 class="text-lg font-medium text-text-primary">测试用例</h3>
            <button
              type="button"
              @click="addTestCase"
              class="text-sm text-accent hover:underline flex items-center gap-1"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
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
              添加用例
            </button>
          </div>

          <div
            v-for="(tc, index) in form.judgeCase"
            :key="index"
            class="mb-4 p-4 bg-bg-primary rounded-lg border border-glass-border relative group"
          >
            <button
              type="button"
              @click="removeTestCase(index)"
              class="absolute top-2 right-2 text-text-muted hover:text-error opacity-0 group-hover:opacity-100 transition-opacity"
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
                <line x1="18" x2="6" y1="6" y2="18" />
                <line x1="6" x2="18" y1="6" y2="18" />
              </svg>
            </button>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  class="block text-xs font-medium text-text-secondary mb-1"
                  >输入</label
                >
                <textarea
                  v-model="tc.input"
                  rows="3"
                  class="w-full px-3 py-2 bg-bg-primary border border-glass-border rounded focus:outline-none focus:border-accent text-text-primary font-mono text-sm resize-none"
                ></textarea>
              </div>
              <div>
                <label
                  class="block text-xs font-medium text-text-secondary mb-1"
                  >输出</label
                >
                <textarea
                  v-model="tc.output"
                  rows="3"
                  class="w-full px-3 py-2 bg-bg-primary border border-glass-border rounded focus:outline-none focus:border-accent text-text-primary font-mono text-sm resize-none"
                ></textarea>
              </div>
            </div>
          </div>
          <div
            v-if="form.judgeCase.length === 0"
            class="text-center text-text-secondary py-4 text-sm"
          >
            暂无测试用例，请添加
          </div>
        </div>

        <div class="pt-6 border-t border-glass-border flex justify-end gap-4">
          <button type="button" @click="$router.back()" class="btn-secondary">
            取消
          </button>
          <button type="submit" class="btn-primary">
            {{ isEdit ? "保存修改" : "创建题目" }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { QuestionControllerService } from "@/api/question/services/QuestionControllerService";
import { message } from "@/utils/message";

const route = useRoute();
const router = useRouter();

const isEdit = computed(() => route.name === "AdminProblemEdit");
const questionId = Number(route.params.id);

const tagsInput = ref("");

const form = reactive({
  title: "",
  tags: [] as string[],
  content: "",
  answer: "",
  judgeConfig: {
    timeLimit: 1000,
    memoryLimit: 256,
    stackLimit: 256,
  },
  judgeCase: [{ input: "", output: "" }],
});

const loadData = async () => {
  try {
    const res = await QuestionControllerService.getQuestionByIdUsingGet(
      questionId
    );
    if (res.code === 0 && res.data) {
      const data = res.data;
      form.title = data.title || "";
      form.tags = data.tags ? JSON.parse(data.tags) : [];
      form.content = data.content || "";
      form.answer = data.answer || "";

      if (data.judgeConfig) {
        const config = JSON.parse(data.judgeConfig);
        form.judgeConfig = {
          timeLimit: config.timeLimit || 1000,
          memoryLimit: config.memoryLimit || 256,
          stackLimit: config.stackLimit || 128,
        };
      }

      if (data.judgeCase) {
        form.judgeCase = JSON.parse(data.judgeCase);
      }
    } else {
      message.error(res.message || "加载题目失败");
    }
  } catch (error: any) {
    console.error("Failed to load question:", error);
    message.error(error.message || "加载题目异常");
  }
};

const addTestCase = () => {
  form.judgeCase.push({ input: "", output: "" });
};

const removeTestCase = (index: number) => {
  form.judgeCase.splice(index, 1);
};

const handleSave = async () => {
  form.tags = tagsInput.value
    .split(",")
    .map((t) => t.trim())
    .filter((t) => t);

  // Mock save
  message.success(isEdit.value ? "更新成功" : "创建成功");
  router.push("/admin/problems");
};

onMounted(() => {
  loadData();
});
</script>
