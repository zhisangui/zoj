<template>
  <div class="admin-user-list">
    <h1 class="text-2xl font-bold text-accent mb-6">用户管理</h1>

    <div class="glass-card p-6">
      <div class="flex justify-between mb-4">
        <input
          v-model="searchParams.userName"
          @keyup.enter="loadData"
          type="text"
          placeholder="搜索用户名..."
          class="px-4 py-2 bg-bg-secondary border border-glass-border rounded-md focus:outline-none focus:border-accent text-text-primary w-64"
        />
        <button
          @click="loadData"
          class="px-4 py-2 bg-bg-secondary text-text-primary rounded-md font-medium hover:bg-glass-border transition-colors"
        >
          搜索
        </button>
      </div>

      <table class="w-full text-left border-collapse">
        <thead>
          <tr class="border-b border-glass-border text-text-secondary">
            <th class="py-3 px-4 font-medium">ID</th>
            <th class="py-3 px-4 font-medium">头像</th>
            <th class="py-3 px-4 font-medium">用户名</th>
            <th class="py-3 px-4 font-medium">角色</th>
            <th class="py-3 px-4 font-medium">创建时间</th>
            <th class="py-3 px-4 font-medium text-right">操作</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="user in userList"
            :key="user.id"
            class="border-b border-glass-border hover:bg-bg-secondary/50 transition-colors"
          >
            <td class="py-3 px-4">{{ user.id }}</td>
            <td class="py-3 px-4">
              <img
                :src="
                  user.userAvatar ||
                  'https://api.dicebear.com/7.x/avataaars/svg?seed=' +
                    (user.userName || user.id)
                "
                alt="avatar"
                class="w-8 h-8 rounded-full bg-bg-secondary"
              />
            </td>
            <td class="py-3 px-4 font-medium">
              {{ user.userName || "未命名用户" }}
            </td>
            <td class="py-3 px-4">
              <span
                class="px-2 py-1 rounded-md text-xs font-medium"
                :class="
                  user.userRole === 'admin'
                    ? 'bg-accent/20 text-accent'
                    : 'bg-bg-secondary text-text-secondary'
                "
              >
                {{ user.userRole === "admin" ? "管理员" : "普通用户" }}
              </span>
            </td>
            <td class="py-3 px-4 text-sm text-text-secondary">
              {{ formatDate(user.createTime) }}
            </td>
            <td class="py-3 px-4 text-right">
              <div class="flex justify-end gap-3">
                <button
                  @click="toggleRole(user)"
                  class="text-accent hover:underline text-sm"
                >
                  {{ user.userRole === "admin" ? "降级" : "设为管理员" }}
                </button>
                <button
                  @click="handleDelete(user.id!)"
                  class="text-error hover:underline text-sm"
                >
                  删除
                </button>
              </div>
            </td>
          </tr>
          <tr v-if="userList.length === 0">
            <td colspan="6" class="py-8 text-center text-text-secondary">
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
          class="px-3 py-1 rounded bg-bg-secondary text-text-secondary disabled:opacity-50 hover:text-text-primary"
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
          class="px-3 py-1 rounded bg-bg-secondary text-text-secondary disabled:opacity-50 hover:text-text-primary"
        >
          下一页
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from "vue";
import dayjs from "dayjs";
import { UserControllerService } from "@/api/user/services/UserControllerService";
import type { UserVO } from "@/api/user/models/UserVO";
import { message } from "@/utils/message";

const userList = ref<UserVO[]>([]);
const total = ref(0);

const searchParams = reactive({
  current: 1,
  pageSize: 10,
  userName: "",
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
      message.error(res.message || "加载用户列表失败");
    }
  } catch (error: any) {
    message.error(error.message || "加载用户列表异常");
  }
};

const changePage = (page: number) => {
  searchParams.current = page;
  loadData();
};

const toggleRole = async (user: UserVO) => {
  if (
    confirm(
      `确定要将 ${user.userName} 设为 ${
        user.userRole === "admin" ? "普通用户" : "管理员"
      } 吗？`
    )
  ) {
    try {
      const newRole = user.userRole === "admin" ? "user" : "admin";
      const res = await UserControllerService.updateUserUsingPost({
        id: user.id,
        userRole: newRole,
      });
      if (res.code === 0) {
        message.success("修改成功");
        loadData();
      } else {
        message.error(res.message || "修改失败");
      }
    } catch (error: any) {
      message.error(error.message || "修改异常");
    }
  }
};

const handleDelete = async (id: number) => {
  if (confirm("确定要删除该用户吗？")) {
    try {
      const res = await UserControllerService.deleteUserUsingPost({ id });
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
