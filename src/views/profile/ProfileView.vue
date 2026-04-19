<template>
  <div class="profile max-w-4xl mx-auto">
    <h1 class="text-2xl font-bold text-accent mb-6">个人中心</h1>

    <!-- User Info Card -->
    <div class="glass-card p-8 mb-6 flex items-start gap-6">
      <img
        :src="
          userStore.loginUser?.userAvatar ||
          'https://api.dicebear.com/7.x/avataaars/svg?seed=' +
            userStore.loginUser?.userName
        "
        alt="avatar"
        class="w-24 h-24 rounded-full bg-bg-primary border-4 border-glass-border"
      />
      <div class="flex-1">
        <div class="flex justify-between items-start">
          <div>
            <h2 class="text-2xl font-bold text-text-primary mb-1">
              {{ userStore.loginUser?.userName || "User" }}
            </h2>
            <p class="text-text-secondary mb-4">
              {{
                userStore.loginUser?.userProfile || "这个人很懒，什么都没写~"
              }}
            </p>
          </div>
          <router-link to="/profile/settings" class="btn-secondary">
            编辑资料
          </router-link>
        </div>
        <div class="flex gap-6 text-sm">
          <div class="flex flex-col">
            <span class="text-text-secondary">注册时间</span>
            <span class="font-mono">{{
              formatDate(userStore.loginUser?.createTime)
            }}</span>
          </div>
          <div class="flex flex-col">
            <span class="text-text-secondary">角色</span>
            <span class="font-mono text-accent">{{
              userStore.loginUser?.userRole === "admin" ? "管理员" : "普通用户"
            }}</span>
          </div>
          <div class="flex flex-col">
            <span class="text-text-secondary">已登录天数</span>
            <span class="font-mono text-accent">{{ stats.loginDays }} 天</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      <div class="glass-card p-6 flex flex-col items-center justify-center">
        <div class="text-text-secondary mb-2">已通过题目</div>
        <div class="text-4xl font-bold text-success font-mono">
          {{ stats.acceptedQuestions }}
        </div>
      </div>
      <div class="glass-card p-6 flex flex-col items-center justify-center">
        <div class="text-text-secondary mb-2">总提交次数</div>
        <div class="text-4xl font-bold text-text-primary font-mono">
          {{ stats.totalSubmissions }}
        </div>
      </div>
      <div class="glass-card p-6 flex flex-col items-center justify-center">
        <div class="text-text-secondary mb-2">通过率</div>
        <div class="text-4xl font-bold text-accent font-mono">
          {{ stats.successRate }}%
        </div>
      </div>
    </div>

    <!-- Heatmap Placeholder -->
    <div class="glass-card p-6 mb-6">
      <h3 class="text-lg font-bold mb-4">提交热力图</h3>
      <ContributionHeatmap />
    </div>

    <!-- Recent Submissions -->
    <div class="glass-card p-6">
      <div class="flex justify-between items-center mb-4">
        <h3 class="text-lg font-bold">最近提交</h3>
        <router-link
          to="/submissions"
          class="text-sm text-accent hover:underline"
          >查看全部</router-link
        >
      </div>
      <table class="w-full text-left border-collapse">
        <thead>
          <tr class="border-b border-glass-border text-text-secondary">
            <th class="py-3 px-4 font-medium">题号</th>
            <th class="py-3 px-4 font-medium">状态</th>
            <th class="py-3 px-4 font-medium">语言</th>
            <th class="py-3 px-4 font-medium">提交时间</th>
          </tr>
        </thead>
        <tbody>
          <tr
            class="border-b border-glass-border hover:bg-bg-card-hover transition-colors"
          >
            <td class="py-3 px-4">
              <router-link to="/problems/1" class="text-accent hover:underline"
                >1</router-link
              >
            </td>
            <td class="py-3 px-4">
              <span class="text-success">Accepted</span>
            </td>
            <td class="py-3 px-4">java</td>
            <td class="py-3 px-4 text-sm text-text-secondary">刚刚</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useUserStore } from "@/stores/useUserStore";
import dayjs from "dayjs";
import ContributionHeatmap from "@/components/profile/ContributionHeatmap.vue";
import { message } from "@/utils/message";

const userStore = useUserStore();

const stats = ref({
  loginDays: 0,
  totalSubmissions: 0,
  acceptedSubmissions: 0,
  successRate: 0,
  totalQuestions: 0,
  acceptedQuestions: 0,
});

const loadStats = async () => {
  try {
    // 模拟调用后端统计接口
    // 实际开发中替换为真实的API调用：await UserControllerService.getUserStatisticsUsingGet()
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Mock数据
    stats.value = {
      loginDays: 15,
      totalSubmissions: 120,
      acceptedSubmissions: 45,
      successRate: 37.5,
      totalQuestions: 30,
      acceptedQuestions: 25,
    };
  } catch (error: any) {
    message.error("加载统计信息失败");
  }
};

const formatDate = (dateStr?: string) => {
  if (!dateStr) return "2026-01-01"; // Mock date
  return dayjs(dateStr).format("YYYY-MM-DD");
};

onMounted(() => {
  loadStats();
});
</script>
