<template>
  <div class="register">
    <h2 class="text-2xl font-bold mb-6 text-center">注册</h2>
    <form @submit.prevent="handleRegister" class="space-y-4">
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
      <div>
        <label class="block text-sm font-medium text-text-secondary mb-1"
          >确认密码</label
        >
        <input
          v-model="form.checkPassword"
          type="password"
          required
          class="w-full px-4 py-2 bg-bg-primary border border-glass-border rounded-md focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent text-text-primary transition-all"
        />
      </div>
      <button type="submit" class="w-full btn-primary mt-6">注册</button>
    </form>
    <div class="mt-4 text-center text-sm text-text-secondary">
      已有账号？
      <router-link to="/user/login" class="text-accent hover:underline"
        >去登录</router-link
      >
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from "vue";
import { useRouter } from "vue-router";
import { UserControllerService } from "@/api/user/services/UserControllerService";
import { message } from "@/utils/message";

const router = useRouter();

const form = reactive({
  userAccount: "",
  userPassword: "",
  checkPassword: "",
});

const handleRegister = async () => {
  if (!form.userAccount || !form.userPassword || !form.checkPassword) {
    message.warning("请填写完整信息");
    return;
  }

  if (form.userPassword !== form.checkPassword) {
    message.warning("两次输入的密码不一致");
    return;
  }

  try {
    const res = await UserControllerService.userRegisterUsingPost(form);
    if (res.code === 0) {
      message.success("注册成功，请登录");
      router.push({ path: "/user/login" });
    } else {
      message.error(res.message || "注册失败");
    }
  } catch (error: any) {
    message.error(error.message || "注册异常");
  }
};
</script>
