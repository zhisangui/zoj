<template>
  <div class="settings max-w-2xl mx-auto">
    <h1 class="text-2xl font-bold text-accent mb-6">个人设置</h1>

    <div class="glass-card p-8">
      <form @submit.prevent="handleSave" class="space-y-6">
        <div>
          <label class="block text-sm font-medium text-text-secondary mb-2"
            >用户名</label
          >
          <input
            v-model="form.userName"
            type="text"
            class="w-full px-4 py-2 bg-bg-primary border border-glass-border rounded-md focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent text-text-primary transition-all"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-text-secondary mb-2"
            >头像 URL</label
          >
          <input
            v-model="form.userAvatar"
            type="text"
            class="w-full px-4 py-2 bg-bg-primary border border-glass-border rounded-md focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent text-text-primary transition-all"
          />
          <div class="mt-2 flex items-center gap-4">
            <img
              :src="
                form.userAvatar ||
                'https://api.dicebear.com/7.x/avataaars/svg?seed=' +
                  form.userName
              "
              alt="avatar preview"
              class="w-12 h-12 rounded-full bg-bg-primary border border-glass-border"
            />
            <span class="text-xs text-text-muted">预览</span>
          </div>
        </div>

        <div>
          <label class="block text-sm font-medium text-text-secondary mb-2"
            >个人简介</label
          >
          <textarea
            v-model="form.userProfile"
            rows="4"
            class="w-full px-4 py-2 bg-bg-primary border border-glass-border rounded-md focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent text-text-primary resize-none transition-all"
          ></textarea>
        </div>

        <div class="pt-4 border-t border-glass-border flex justify-end gap-4">
          <button type="button" @click="$router.back()" class="btn-secondary">
            取消
          </button>
          <button type="submit" class="btn-primary">保存修改</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, onMounted } from "vue";
import { useUserStore } from "@/stores/useUserStore";
import { useRouter } from "vue-router";

const userStore = useUserStore();
const router = useRouter();

const form = reactive({
  userName: "",
  userAvatar: "",
  userProfile: "",
});

onMounted(() => {
  if (userStore.loginUser) {
    form.userName = userStore.loginUser.userName || "";
    form.userAvatar = userStore.loginUser.userAvatar || "";
    form.userProfile = userStore.loginUser.userProfile || "";
  }
});

const handleSave = async () => {
  // Mock save
  if (userStore.loginUser) {
    userStore.loginUser.userName = form.userName;
    userStore.loginUser.userAvatar = form.userAvatar;
    userStore.loginUser.userProfile = form.userProfile;
  }
  alert("保存成功");
  router.push("/profile");
};
</script>
