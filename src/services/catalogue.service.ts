import { apiClient } from "./api";
import type { ApiResponse, Category, Service } from "@/types/api";

export const catalogueService = {
  async getPublicCategories() {
    const res = await apiClient.get<ApiResponse<Category[]>>("/public/categories");
    return res.data.data;
  },

  async getCategoryBySlug(slug: string) {
    const res = await apiClient.get<ApiResponse<Category>>(`/public/categories/${slug}`);
    return res.data.data;
  },

  async getPublicServices(params?: {
    categorySlug?: string;
    search?: string;
    featured?: boolean;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: string;
  }) {
    const res = await apiClient.get<ApiResponse<Service[]>>("/public/services", { params });
    return {
      items: res.data.data,
      meta: res.data.meta || { total: 0, page: 1, limit: 12, totalPages: 1 },
    };
  },

  async getServiceBySlug(slug: string) {
    const res = await apiClient.get<ApiResponse<Service>>(`/public/services/${slug}`);
    return res.data.data;
  },

  async getPublicContent(key?: string) {
    const res = await apiClient.get<ApiResponse<any>>("/public/content", {
      params: key ? { key } : undefined,
    });
    return res.data.data;
  },
};
