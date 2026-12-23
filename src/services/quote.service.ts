import { apiClient } from "./api";
import type { ApiResponse, QuoteRequest } from "@/types/api";

export const quoteService = {
  async uploadArtwork(files: File[]) {
    const formData = new FormData();
    files.forEach((f) => formData.append("files", f));
    const res = await apiClient.post<ApiResponse<any[]>>("/public/uploads", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return res.data.data;
  },

  async submitQuoteRequest(payload: Record<string, any>) {
    const res = await apiClient.post<ApiResponse<QuoteRequest>>(
      "/public/quote-requests",
      payload
    );
    return res.data.data;
  },
};
