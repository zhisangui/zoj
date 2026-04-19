import axios from "axios";
import { OpenAPI as UserOpenAPI } from "@/api/user/core/OpenAPI";
import { OpenAPI as QuestionOpenAPI } from "@/api/question/core/OpenAPI";
import { OpenAPI as JudgeOpenAPI } from "@/api/judge/core/OpenAPI";
import { useUserStore } from "@/stores/useUserStore";
import router from "@/router";

// 配置 OpenAPI 基础路径和凭证
const API_BASE_URL =
  process.env.VUE_APP_API_BASE_URL || "http://localhost:8804";

UserOpenAPI.BASE = API_BASE_URL;
UserOpenAPI.WITH_CREDENTIALS = true;

QuestionOpenAPI.BASE = API_BASE_URL;
QuestionOpenAPI.WITH_CREDENTIALS = true;

JudgeOpenAPI.BASE = API_BASE_URL;
JudgeOpenAPI.WITH_CREDENTIALS = true;

// 配置 Axios 全局拦截器
axios.defaults.withCredentials = true;

// 请求拦截器
axios.interceptors.request.use(
  (config) => {
    // 可以在这里添加 token 等请求头
    // const token = localStorage.getItem("token");
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器
axios.interceptors.response.use(
  (response) => {
    // 统一处理业务错误
    const res = response.data;
    // 假设后端返回格式为 { code: number, data: any, message: string }
    // code === 0 表示成功
    if (res.code !== undefined && res.code !== 0) {
      // 可以在这里统一弹出错误提示，例如使用 Message 组件
      console.error("API Error:", res.message);

      // 40100 表示未登录
      if (res.code === 40100) {
        const userStore = useUserStore();
        userStore.loginUser = null;
        // 如果当前不在登录页，且不是获取当前登录用户的接口，则跳转到登录页
        if (
          router.currentRoute.value.path !== "/user/login" &&
          !response.config.url?.includes("/api/user/get/login")
        ) {
          router.push({
            path: "/user/login",
            query: { redirect: router.currentRoute.value.fullPath },
          });
        }
      }
      return Promise.reject(new Error(res.message || "Error"));
    }
    return response;
  },
  (error) => {
    // 处理 HTTP 错误状态码
    if (error.response) {
      const status = error.response.status;
      if (status === 401) {
        const userStore = useUserStore();
        userStore.loginUser = null;
        router.push({
          path: "/user/login",
          query: { redirect: router.currentRoute.value.fullPath },
        });
      } else if (status === 403) {
        router.push("/403");
      } else if (status === 404) {
        router.push("/404");
      } else if (status >= 500) {
        console.error("Server Error:", error.response.data);
      }
    } else {
      console.error("Network Error:", error.message);
    }
    return Promise.reject(error);
  }
);

export default axios;
