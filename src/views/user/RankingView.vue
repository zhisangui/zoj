<template>
  <div class="ranking">
    <h1 class="text-2xl font-bold text-accent mb-6">排行榜</h1>
    <div class="glass-card p-6">
      <table class="w-full text-left border-collapse">
        <thead>
          <tr class="border-b border-glass-border text-text-secondary">
            <th class="py-3 px-4 font-medium w-20">排名</th>
            <th class="py-3 px-4 font-medium">用户</th>
            <th class="py-3 px-4 font-medium">AC 数量</th>
            <th class="py-3 px-4 font-medium">提交总数</th>
            <th class="py-3 px-4 font-medium">通过率</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(user, index) in userList"
            :key="user.id"
            class="border-b border-glass-border hover:bg-bg-card-hover transition-colors"
            :class="{ 'bg-accent/10': isCurrentUser(user.id) }"
          >
            <td class="py-3 px-4">
              <div
                class="flex items-center justify-center w-8 h-8 rounded-full font-bold"
                :class="getRankClass(index + 1)"
              >
                {{ index + 1 }}
              </div>
            </td>
            <td class="py-3 px-4">
              <div class="flex items-center gap-3">
                <img
                  :src="
                    user.userAvatar ||
                    'https://api.dicebear.com/7.x/avataaars/svg?seed=' +
                      user.userName
                  "
                  alt="avatar"
                  class="w-8 h-8 rounded-full bg-bg-primary border border-glass-border"
                />
                <span
                  class="font-medium"
                  :class="{ 'text-accent': isCurrentUser(user.id) }"
                  >{{ user.userName }}</span
                >
              </div>
            </td>
            <td class="py-3 px-4 font-mono text-success">
              {{ user.acceptedNum || 0 }}
            </td>
            <td class="py-3 px-4 font-mono text-text-secondary">
              {{ user.submitNum || 0 }}
            </td>
            <td class="py-3 px-4 font-mono text-text-secondary">
              {{ getPassRate(user).toFixed(1) }}%
            </td>
          </tr>
          <tr v-if="userList.length === 0">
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
import { useUserStore } from "@/stores/useUserStore";
import { UserControllerService } from "@/api/user/services/UserControllerService";
import type { UserVO } from "@/api/user/models/UserVO";
import { message } from "@/utils/message";

const userStore = useUserStore();

// Extend UserVO for ranking display if needed, or use as is
interface RankingUserVO extends UserVO {
  acceptedNum?: number;
  submitNum?: number;
}

const userList = ref<RankingUserVO[]>([]);
const total = ref(0);

const searchParams = reactive({
  current: 1,
  pageSize: 50,
});

const loadData = async () => {
  try {
    const res = await UserControllerService.listUserVoByPageUsingPost(
      searchParams
    );
    if (res.code === 0 && res.data) {
      userList.value = res.data.records || [];
      total.value = res.data.total || 0;
    } else {
      userList.value = [];
      total.value = 0;
      message.error(res.message || "加载排行榜失败");
    }
  } catch (error: any) {
    console.error("Failed to load ranking:", error);
    userList.value = [];
    total.value = 0;
    message.error(error.message || "加载排行榜异常");
  }
};

const changePage = (page: number) => {
  searchParams.current = page;
  loadData();
};

const getPassRate = (user: RankingUserVO) => {
  if (!user.submitNum || user.submitNum === 0) return 0;
  return ((user.acceptedNum || 0) / user.submitNum) * 100;
};

const isCurrentUser = (id?: number) => {
  return userStore.loginUser?.id === id;
};

const getRankClass = (rank: number) => {
  if (rank === 1) return "bg-warning text-bg-primary"; // Gold
  if (rank === 2) return "bg-text-secondary text-bg-primary"; // Silver
  if (rank === 3) return "bg-orange-700 text-bg-primary"; // Bronze
  return "bg-bg-primary border border-glass-border text-text-secondary";
};

onMounted(() => {
  loadData();
});
</script>
