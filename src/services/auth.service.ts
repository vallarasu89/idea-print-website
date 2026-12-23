import { apiClient } from "./api";
import type { ApiResponse, AdminUser } from "@/types/api";

export const authService = {
  async login(credentials: { email: string; password: string }) {
    const res = await apiClient.post<ApiResponse<{ user: AdminUser; token: string }>>(
      "/admin/auth/login",
      credentials
    );
    if (res.data?.data?.token) {
      localStorage.setItem("idea_print_token", res.data.data.token);
    }
    return res.data.data;
  },

  async logout() {
    localStorage.removeItem("idea_print_token");
    const res = await apiClient.post<ApiResponse<null>>("/admin/auth/logout");
    return res.data;
  },

  async getMe() {
    const res = await apiClient.get<ApiResponse<AdminUser>>("/admin/auth/me");
    return res.data.data;
  },

  async changePassword(payload: { currentPassword: string; newPassword: string }) {
    const res = await apiClient.post<ApiResponse<null>>(
      "/admin/auth/change-password",
      payload
    );
    return res.data;
  },
};
