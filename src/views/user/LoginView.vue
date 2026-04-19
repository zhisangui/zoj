<template>
  <div class="login">
    <h2 class="text-2xl font-bold mb-6 text-center">登录</h2>
    <form @submit.prevent="handleLogin" class="space-y-4">
      <div>
        <label class="block text-sm font-medium text-text-secondary mb-1"
          >账号</label
        >
        <input
          v-model="form.userAccount"
          type="text"
          required
          class="w-full px-4 py-2 bg-bg-primary border border-glass-border rounded-md focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent text-text-primary transition-all"
        />
      </div>
      <div>
        <label class="block text-sm font-medium text-text-secondary mb-1"
          >密码</label
        >
        <input
          v-model="form.userPassword"
          type="password"
          required
          class="w-full px-4 py-2 bg-bg-primary border border-glass-border rounded-md focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent text-text-primary transition-all"
        />
      </div>
      <button type="submit" class="w-full btn-primary mt-6">登录</button>
    </form>
    <div class="mt-4 text-center text-sm text-text-secondary">
      没有账号？
      <router-link to="/user/register" class="text-accent hover:underline"
        >去注册</router-link
      >
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from "vue";
import { useRouter } from "vue-router";
import { useUserStore } from "@/stores/useUserStore";
import { UserControllerService } from "@/api/user/services/UserControllerService";
import { message } from "@/utils/message";

const router = useRouter();
const userStore = useUserStore();

const form = reactive({
  userAccount: "",
  userPassword: "",
});

const handleLogin = async () => {
  if (!form.userAccount || !form.userPassword) {
    message.warning("请输入账号和密码");
    return;
  }

  try {
    const res = await UserControllerService.userLoginUsingPost(form);
    if (res.code === 0) {
      message.success("登录成功");
      await userStore.fetchLoginUser();
      router.push({ path: "/" });
    } else {
      message.error(res.message || "登录失败");
    }
  } catch (error: any) {
    message.error(error.message || "登录异常");
  }
};
</script>
