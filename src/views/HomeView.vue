<template>
  <div class="home max-w-7xl mx-auto">
    <div class="flex items-center justify-between mb-8">
      <h1 class="text-3xl font-bold text-text-primary">Dashboard</h1>
      <div class="text-sm text-text-secondary">
        {{ currentDate }}
      </div>
    </div>

    <!-- Bento Grid Layout -->
    <div
      class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[180px]"
    >
      <!-- Welcome Card (Large) -->
      <div
        class="glass-card p-6 md:col-span-2 lg:col-span-2 row-span-1 flex flex-col justify-between relative overflow-hidden group"
      >
        <div
          class="absolute -right-10 -top-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl group-hover:bg-accent/20 transition-colors duration-500"
        ></div>
        <div>
          <h2 class="text-2xl font-bold mb-2 text-text-primary">
            欢迎回来,
            <span class="text-accent">{{
              userStore.loginUser?.userName || "Guest"
            }}</span>
            👋
          </h2>
          <p class="text-text-secondary">
            今天是个写代码的好日子。你已经打卡
            <span class="font-bold text-text-primary">{{ checkInDays }}</span>
            天，继续保持！
          </p>
        </div>
        <div class="flex gap-4 mt-4">
          <router-link
            to="/problems"
            class="btn-primary inline-flex items-center gap-2"
          >
            <Play class="w-4 h-4" />
            开始做题
          </router-link>
          <router-link
            to="/submissions"
            class="btn-secondary inline-flex items-center gap-2"
          >
            <History class="w-4 h-4" />
            查看记录
          </router-link>
        </div>
      </div>

      <!-- Stats Card 1 -->
      <div
        class="glass-card p-6 flex flex-col justify-center items-center text-center hover:-translate-y-1 transition-transform duration-300"
      >
        <div
          class="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center mb-3"
        >
          <CheckCircle class="w-6 h-6 text-green-500" />
        </div>
        <div class="text-3xl font-bold text-text-primary mb-1">
          {{ stats.acceptedQuestions }}
        </div>
        <div class="text-sm text-text-secondary">已解决题目</div>
      </div>

      <!-- Stats Card 2 -->
      <div
        class="glass-card p-6 flex flex-col justify-center items-center text-center hover:-translate-y-1 transition-transform duration-300"
      >
        <div
          class="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center mb-3"
        >
          <Target class="w-6 h-6 text-blue-500" />
        </div>
        <div class="text-3xl font-bold text-text-primary mb-1">
          {{ stats.successRate }}%
        </div>
        <div class="text-sm text-text-secondary">提交通过率</div>
      </div>

      <!-- Recent Activity (Medium) -->
      <div
        class="glass-card p-6 md:col-span-2 lg:col-span-2 row-span-2 flex flex-col"
      >
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-semibold flex items-center gap-2">
            <Activity class="w-5 h-5 text-accent" />
            最近动态
          </h3>
          <router-link
            to="/submissions"
            class="text-sm text-accent hover:underline"
            >查看全部</router-link
          >
        </div>
        <div class="flex-1 overflow-y-auto pr-2 custom-scrollbar">
          <div class="space-y-4">
            <div
              v-for="submission in recentSubmissions"
              :key="submission.id"
              class="flex items-center justify-between p-3 rounded-lg bg-bg-primary hover:bg-bg-card-hover transition-colors"
            >
              <div class="flex items-center gap-3">
                <div
                  class="w-2 h-2 rounded-full"
                  :class="getStatusBgColor(submission)"
                ></div>
                <div>
                  <div class="font-medium text-text-primary">
                    {{
                      submission.question?.title ||
                      `题目 ${submission.questionId}`
                    }}
                  </div>
                  <div class="text-xs text-text-secondary">
                    {{ submission.language }} •
                    {{ formatTime(submission.createTime) }}
                  </div>
                </div>
              </div>
              <div
                class="text-sm font-medium"
                :class="getStatusColor(submission)"
              >
                {{ getStatusText(submission) }}
              </div>
            </div>
            <div
              v-if="recentSubmissions.length === 0"
              class="text-center text-text-secondary py-4"
            >
              暂无动态
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Links (Medium) -->
      <div
        class="glass-card p-6 md:col-span-1 lg:col-span-2 row-span-2 flex flex-col"
      >
        <h3 class="text-lg font-semibold mb-4 flex items-center gap-2">
          <Compass class="w-5 h-5 text-accent" />
          快速导航
        </h3>
        <div class="grid grid-cols-2 gap-4 flex-1">
          <router-link
            to="/problems"
            class="p-4 rounded-xl bg-bg-primary hover:bg-bg-card-hover transition-colors flex flex-col items-center justify-center gap-2 group"
          >
            <BookOpen
              class="w-8 h-8 text-text-secondary group-hover:text-accent transition-colors"
            />
            <span class="font-medium">题库</span>
          </router-link>
          <router-link
            to="/profile"
            class="p-4 rounded-xl bg-bg-primary hover:bg-bg-card-hover transition-colors flex flex-col items-center justify-center gap-2 group"
          >
            <User
              class="w-8 h-8 text-text-secondary group-hover:text-blue-500 transition-colors"
            />
            <span class="font-medium">个人中心</span>
          </router-link>
          <a
            href="https://github.com"
            target="_blank"
            class="p-4 rounded-xl bg-bg-primary hover:bg-bg-card-hover transition-colors flex flex-col items-center justify-center gap-2 group"
          >
            <Github
              class="w-8 h-8 text-text-secondary group-hover:text-text-primary transition-colors"
            />
            <span class="font-medium">开源仓库</span>
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from "vue";
import { useUserStore } from "@/stores/useUserStore";
import { QuestionControllerService } from "@/api/question/services/QuestionControllerService";
import type { QuestionSubmitVO } from "@/api/question/models/QuestionSubmitVO";
import axios from "@/plugins/axios";
import { OpenAPI as UserOpenAPI } from "@/api/user/core/OpenAPI";
import dayjs from "dayjs";
import "dayjs/locale/zh-cn";
import relativeTime from "dayjs/plugin/relativeTime";
dayjs.extend(relativeTime);
dayjs.locale("zh-cn");
import {
  Play,
  History,
  CheckCircle,
  Target,
  Activity,
  Compass,
  BookOpen,
  User,
  Github,
} from "lucide-vue-next";

const userStore = useUserStore();

const currentDate = computed(() => {
  return dayjs().format("YYYY年MM月DD日 dddd");
});

const stats = ref({
  loginDays: 0,
  totalSubmissions: 0,
  acceptedSubmissions: 0,
  successRate: 0,
  totalQuestions: 0,
  acceptedQuestions: 0,
});

const recentSubmissions = ref<QuestionSubmitVO[]>([]);
const checkInDays = ref(0);

const loadStats = async () => {
  try {
    const res = await axios.get(`${UserOpenAPI.BASE}/api/user/statistics`);
    if (res.data && res.data.code === 0) {
      stats.value = res.data.data;
    }
  } catch (error: any) {
    console.error("加载统计信息失败", error);
  }
};

const loadRecentSubmissions = async () => {
  try {
    const res = await QuestionControllerService.listQuestionVoByPageUsingPost({
      current: 1,
      pageSize: 5,
      sortField: "createTime",
      sortOrder: "descend",
    });
    if (res.code === 0 && res.data) {
      recentSubmissions.value = res.data.records || [];
    }
  } catch (error: any) {
    console.error("加载最近动态失败", error);
  }
};

const loadCheckInDays = async () => {
  try {
    const pageSize = 100;
    let current = 1;
    let total = 0;
    const activeDays = new Set<string>();

    do {
      const res = await QuestionControllerService.listQuestionVoByPageUsingPost(
        {
          current,
          pageSize,
        }
      );

      if (res.code !== 0 || !res.data) {
        break;
      }

      const records = res.data.records || [];
      records.forEach((submission) => {
        if (submission.createTime) {
          activeDays.add(dayjs(submission.createTime).format("YYYY-MM-DD"));
        }
      });

      total = Number(res.data.total || 0);
      if (records.length === 0) {
        break;
      }

      current += 1;
    } while ((current - 1) * pageSize < total && current <= 50);

    checkInDays.value = activeDays.size;
  } catch (error: any) {
    console.error("加载打卡天数失败", error);
    checkInDays.value = 0;
  }
};

const getStatusText = (submission: QuestionSubmitVO) => {
  if (submission.status === 0) return "等待中";
  if (submission.status === 1) return "判题中";
  if (submission.status === 3) return "系统错误";
  return submission.judgeInfo?.message || "未知";
};

const getStatusColor = (submission: QuestionSubmitVO) => {
  if (submission.status === 0 || submission.status === 1)
    return "text-blue-500";
  if (submission.status === 3) return "text-red-500";
  const msg = submission.judgeInfo?.message;
  if (msg === "Accepted") return "text-green-500";
  if (msg === "Wrong Answer") return "text-red-500";
  if (msg === "Time Limit Exceeded" || msg === "Memory Limit Exceeded")
    return "text-yellow-500";
  return "text-gray-500";
};

const getStatusBgColor = (submission: QuestionSubmitVO) => {
  if (submission.status === 0 || submission.status === 1) return "bg-blue-500";
  if (submission.status === 3) return "bg-red-500";
  const msg = submission.judgeInfo?.message;
  if (msg === "Accepted") return "bg-green-500";
  if (msg === "Wrong Answer") return "bg-red-500";
  if (msg === "Time Limit Exceeded" || msg === "Memory Limit Exceeded")
    return "bg-yellow-500";
  return "bg-gray-500";
};

const formatTime = (time?: string) => {
  if (!time) return "";
  return dayjs(time).fromNow();
};

onMounted(() => {
  loadStats();
  loadRecentSubmissions();
  loadCheckInDays();
});
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: var(--glass-border);
  border-radius: 4px;
}
.custom-scrollbar:hover::-webkit-scrollbar-thumb {
  background: var(--color-text-secondary);
}
</style>
