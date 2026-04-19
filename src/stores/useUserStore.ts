import { defineStore } from "pinia";
import { UserControllerService } from "@/api/user/services/UserControllerService";

export const useUserStore = defineStore("user", {
  state: () => ({
    loginUser: null as any,
  }),
  getters: {
    isLoggedIn: (state) => !!state.loginUser,
    isAdmin: (state) => state.loginUser?.userRole === "admin",
  },
  actions: {
    async fetchLoginUser() {
      try {
        const res = await UserControllerService.getLoginUserUsingGet();
        if (res.code === 0) {
          this.loginUser = res.data;
        } else {
          this.loginUser = null;
        }
      } catch (error) {
        console.error("Failed to fetch login user", error);
        this.loginUser = null;
      }
    },
    async logout() {
      try {
        await UserControllerService.userLogoutUsingPost();
        this.loginUser = null;
      } catch (error) {
        console.error("Logout failed", error);
      }
    },
  },
});
