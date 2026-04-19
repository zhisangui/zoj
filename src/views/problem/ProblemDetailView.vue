<template>
  <div class="flex h-full relative overflow-hidden">
    <SplitPane :defaultRatio="0.5" :minRatio="0.3" :maxRatio="0.7">
      <!-- Left Panel: Problem Description -->
      <template #left>
        <div class="flex flex-col h-full bg-bg-primary">
          <div class="flex border-b border-glass-border shrink-0">
            <button
              class="px-6 py-3 font-medium transition-colors"
              :class="
                activeTab === 'desc'
                  ? 'text-accent border-b-2 border-accent'
                  : 'text-text-secondary hover:text-text-primary'
              "
              @click="activeTab = 'desc'"
            >
              题目描述
            </button>
            <button
              class="px-6 py-3 font-medium transition-colors"
              :class="
                activeTab === 'submissions'
                  ? 'text-accent border-b-2 border-accent'
                  : 'text-text-secondary hover:text-text-primary'
              "
              @click="activeTab = 'submissions'"
            >
              提交记录
            </button>
          </div>

          <div class="flex-1 overflow-y-auto p-6">
            <div v-if="activeTab === 'desc'">
              <div class="flex justify-between items-start mb-4">
                <h1 class="text-2xl font-bold">
                  {{ question?.title || "加载中..." }}
                </h1>
                <button
                  @click="requestAIAssist"
                  :disabled="isAIAssisting"
                  class="px-4 py-2 bg-accent/10 text-accent border border-accent/20 rounded-md hover:bg-accent/20 transition-colors flex items-center gap-2 disabled:opacity-50"
                >
                  <svg
                    v-if="isAIAssisting"
                    class="animate-spin h-4 w-4"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      class="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      stroke-width="4"
                    ></circle>
                    <path
                      class="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  <svg
                    v-else
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z"
                    />
                  </svg>
                  {{ isAIAssisting ? "AI分析中..." : "AI 辅助分析" }}
                </button>
              </div>
              <div class="flex gap-2 mb-6 flex-wrap">
                <span
                  v-for="tag in question?.tags"
                  :key="tag"
                  class="px-2 py-1 bg-bg-primary border border-glass-border text-text-secondary rounded text-xs"
                >
                  {{ tag }}
                </span>
              </div>

              <div
                class="flex gap-6 mb-6 text-sm text-text-secondary bg-bg-primary p-3 rounded-lg border border-glass-border"
              >
                <div>
                  时间限制:
                  <span class="text-text-primary font-mono"
                    >{{ question?.judgeConfig?.timeLimit || 1000 }} ms</span
                  >
                </div>
                <div>
                  内存限制:
                  <span class="text-text-primary font-mono"
                    >{{ question?.judgeConfig?.memoryLimit || 256 }} MB</span
                  >
                </div>
              </div>

              <MarkdownRenderer :content="question?.content || ''" />

              <!-- AI Assist Result -->
              <div
                v-if="aiAssistResult"
                class="mt-8 p-6 bg-accent/5 border border-accent/20 rounded-lg"
              >
                <div
                  class="flex items-center gap-2 mb-4 text-accent font-bold text-lg"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                    />
                  </svg>
                  AI 解题思路分析
                </div>
                <MarkdownRenderer :content="aiAssistResult" />
              </div>
            </div>

            <div v-else-if="activeTab === 'submissions'">
              <div
                v-if="submissionsLoading"
                class="text-center text-text-secondary py-10"
              >
                提交记录加载中...
              </div>
              <div
                v-else-if="submissionList.length === 0"
                class="text-center text-text-secondary py-10"
              >
                暂无提交记录
              </div>
              <div v-else class="space-y-3">
                <div
                  v-for="submission in submissionList"
                  :key="submission.id"
                  class="p-4 rounded-lg border border-glass-border bg-bg-card"
                >
                  <div class="flex items-center justify-between gap-3">
                    <div class="text-sm text-text-secondary">
                      <span class="font-mono">#{{ submission.id }}</span>
                      <span class="mx-2">•</span>
                      <span>{{ submission.language || "--" }}</span>
                      <span class="mx-2">•</span>
                      <span>{{
                        formatSubmissionTime(submission.createTime)
                      }}</span>
                    </div>
                    <span
                      class="px-2 py-1 rounded-md text-xs font-medium"
                      :class="getSubmissionStatusClass(submission)"
                    >
                      {{ getSubmissionStatusText(submission) }}
                    </span>
                  </div>
                  <div class="mt-2 text-xs text-text-secondary">
                    耗时 {{ submission.judgeInfo?.time ?? "--" }} ms
                    <span class="mx-2">|</span>
                    内存 {{ submission.judgeInfo?.memory ?? "--" }} KB
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </template>

      <!-- Right Panel: Code Editor -->
      <template #right>
        <div class="flex flex-col h-full bg-bg-primary">
          <div
            class="h-12 border-b border-glass-border flex items-center px-4 justify-between shrink-0"
          >
            <select
              v-model="form.language"
              class="bg-bg-primary border border-glass-border rounded px-3 py-1 text-sm focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent text-text-primary transition-all"
            >
              <option value="java">Java</option>
              <option value="cpp">C++</option>
              <option value="python">Python</option>
            </select>
            <div class="flex gap-2">
              <button
                @click="resetCode"
                class="px-3 py-1 text-sm text-text-secondary hover:text-text-primary transition-colors"
              >
                重置代码
              </button>
            </div>
          </div>

          <div class="flex-1 relative">
            <CodeEditor
              v-model="form.code"
              :language="form.language"
              theme="vs"
            />
          </div>

          <div
            class="h-14 border-t border-glass-border flex items-center justify-end px-4 bg-bg-primary shrink-0"
          >
            <button
              @click="submitCode"
              :disabled="isSubmitting"
              class="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <svg
                v-if="isSubmitting"
                class="animate-spin h-4 w-4"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  class="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  stroke-width="4"
                ></circle>
                <path
                  class="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
              {{ isSubmitting ? "提交中..." : "提交代码" }}
            </button>
          </div>
        </div>
      </template>
    </SplitPane>

    <!-- Submission Pipeline Drawer -->
    <SubmissionPipeline
      :visible="pipelineVisible"
      :status="judgeStatus"
      :judgeInfo="judgeInfo"
      @close="pipelineVisible = false"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, watch, onUnmounted } from "vue";
import { useRoute } from "vue-router";
import { useLocalStorage } from "@vueuse/core";
import SplitPane from "@/components/problem/SplitPane.vue";
import CodeEditor from "@/components/editor/CodeEditor.vue";
import MarkdownRenderer from "@/components/editor/MarkdownRenderer.vue";
import SubmissionPipeline from "@/components/problem/SubmissionPipeline.vue";
import { QuestionControllerService } from "@/api/question/services/QuestionControllerService";
import { request as __request } from "@/api/question/core/request";
import { OpenAPI } from "@/api/question/core/OpenAPI";
import type { QuestionVO } from "@/api/question/models/QuestionVO";
import type { QuestionSubmitVO } from "@/api/question/models/QuestionSubmitVO";
import dayjs from "dayjs";
import { message } from "@/utils/message";

const route = useRoute();
const questionId = Number(route.params.id);

const activeTab = ref("desc");
const question = ref<QuestionVO | null>(null);

const storageKey = `zoj_code_${questionId}`;
const savedCode = useLocalStorage(storageKey, "");

const form = reactive({
  language: "java",
  code: savedCode.value || "",
});

watch(
  () => form.code,
  (newCode) => {
    savedCode.value = newCode;
  }
);

// Pipeline state
const pipelineVisible = ref(false);
const isSubmitting = ref(false);
const judgeStatus = ref(0); // 0: waiting, 1: judging, 2: completed, 3: failed
const judgeInfo = ref<any>(null);
let pollingTimer: number | null = null;

// Submission history state
const submissionList = ref<QuestionSubmitVO[]>([]);
const submissionsLoading = ref(false);

// AI Assist state
const isAIAssisting = ref(false);
const aiAssistResult = ref("");

const loadData = async () => {
  try {
    const res = await QuestionControllerService.getQuestionVoByIdUsingGet(
      questionId
    );
    if (res.code === 0 && res.data) {
      question.value = res.data;
    } else {
      message.error(res.message || "加载题目失败");
    }
  } catch (error: any) {
    message.error(error.message || "加载题目异常");
  }
};

const loadSubmissions = async () => {
  submissionsLoading.value = true;
  try {
    const res = await QuestionControllerService.listQuestionVoByPageUsingPost({
      current: 1,
      pageSize: 20,
      questionId,
      sortField: "createTime",
      sortOrder: "descend",
    });

    if (res.code === 0 && res.data) {
      submissionList.value = res.data.records || [];
    } else {
      submissionList.value = [];
    }
  } catch (error) {
    console.error("加载提交记录失败:", error);
    submissionList.value = [];
  } finally {
    submissionsLoading.value = false;
  }
};

const getSubmissionStatusText = (submission: QuestionSubmitVO) => {
  if (submission.status === 0) return "等待中";
  if (submission.status === 1) return "判题中";
  if (submission.status === 3) return "系统错误";
  return submission.judgeInfo?.message || "未知";
};

const getSubmissionStatusClass = (submission: QuestionSubmitVO) => {
  if (submission.status === 0)
    return "bg-bg-primary border border-glass-border text-text-secondary";
  if (submission.status === 1) return "bg-accent/10 text-accent";
  if (submission.status === 3) return "bg-error/10 text-error";

  const msg = submission.judgeInfo?.message;
  if (msg === "Accepted") return "bg-success/10 text-success";
  if (msg === "Wrong Answer") return "bg-error/10 text-error";
  if (msg === "Time Limit Exceeded" || msg === "Memory Limit Exceeded") {
    return "bg-warning/10 text-warning";
  }

  return "bg-bg-primary border border-glass-border text-text-secondary";
};

const formatSubmissionTime = (time?: string) => {
  if (!time) return "--";
  return dayjs(time).format("YYYY-MM-DD HH:mm:ss");
};

const resetCode = () => {
  form.code = getDefaultCode(form.language);
};

const getDefaultCode = (lang: string) => {
  switch (lang) {
    case "java":
      return "public class Main {\n    public static void main(String[] args) {\n        // Write your code here\n    }\n}";
    case "cpp":
      return "#include <iostream>\nusing namespace std;\n\nint main() {\n    // Write your code here\n    return 0;\n}";
    case "python":
      return "# Write your code here\n";
    default:
      return "";
  }
};

watch(
  () => form.language,
  (newLang) => {
    // Only reset if empty or matches default
    if (
      !form.code ||
      form.code === getDefaultCode(newLang === "java" ? "cpp" : "java")
    ) {
      resetCode();
    }
  }
);

const submitCode = async () => {
  if (!form.code.trim()) {
    message.warning("代码不能为空");
    return;
  }

  isSubmitting.value = true;
  pipelineVisible.value = true;
  judgeStatus.value = 0;
  judgeInfo.value = null;

  try {
    const res = await QuestionControllerService.doSubmitUsingPost({
      questionId,
      language: form.language,
      code: form.code,
    });

    if (res.code === 0 && res.data) {
      const submitId = res.data;
      message.success("提交成功，正在判题...");
      startPolling(submitId as unknown as number);
    } else {
      // Fallback if submission fails
      judgeStatus.value = 3;
      judgeInfo.value = { message: res.message || "提交失败" };
      isSubmitting.value = false;
      message.error(res.message || "提交失败");
    }
  } catch (error: any) {
    judgeStatus.value = 3;
    judgeInfo.value = { message: error.message || "提交异常" };
    isSubmitting.value = false;
    message.error(error.message || "提交异常");
  }
};

const startPolling = (submitId: number) => {
  judgeStatus.value = 1; // Judging
  let count = 0;

  pollingTimer = window.setInterval(async () => {
    count++;
    if (count > 30) {
      // Timeout after 30 seconds
      stopPolling();
      judgeStatus.value = 3;
      judgeInfo.value = {
        message: "判题超时",
      };
      isSubmitting.value = false;
      await loadSubmissions();
      return;
    }

    try {
      const res = await QuestionControllerService.listQuestionVoByPageUsingPost(
        {
          current: 1,
          pageSize: 1,
          questionId,
          sortField: "createTime",
          sortOrder: "descend",
        }
      );

      if (res.code !== 0 || !res.data) {
        return;
      }

      const currentSubmission = (res.data.records || []).find(
        (item) => Number(item.id) === Number(submitId)
      );

      if (!currentSubmission) {
        return;
      }

      const status = Number(currentSubmission.status);
      if (status === 0 || status === 1) {
        return;
      }

      stopPolling();
      judgeStatus.value = status;
      judgeInfo.value = currentSubmission.judgeInfo || {
        message: status === 2 ? "Accepted" : "Failed",
      };
      isSubmitting.value = false;
      await loadSubmissions();
    } catch (error) {
      console.error("Polling error:", error);
    }
  }, 1000);
};

const stopPolling = () => {
  if (pollingTimer) {
    clearInterval(pollingTimer);
    pollingTimer = null;
  }
};

const requestAIAssist = async () => {
  if (!question.value) return;

  isAIAssisting.value = true;
  aiAssistResult.value = "";

  try {
    const res = await __request(OpenAPI, {
      method: "POST",
      url: "/api/question/ai_assist",
      body: { questionId },
    });

    if (res.code === 0 && res.data) {
      aiAssistResult.value = res.data;
      message.success("AI分析完成");
    } else {
      throw new Error(res.message || "AI分析失败");
    }
  } catch (error: any) {
    message.error(error.message || "AI分析失败，请稍后重试");
  } finally {
    isAIAssisting.value = false;
  }
};

onMounted(() => {
  loadData();
  loadSubmissions();
  if (!form.code) {
    resetCode();
  }
});

onUnmounted(() => {
  stopPolling();
});
</script>
