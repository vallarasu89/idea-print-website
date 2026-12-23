import { createApi, BaseQueryFn } from "@reduxjs/toolkit/query/react";
import { apiClient } from "@/services/api";
import { handleMockPublicRequest } from "@/data/mockDb";

interface AxiosBaseQueryArgs {
  url: string;
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  params?: Record<string, unknown>;
}

const USE_MOCK_API = import.meta.env.VITE_USE_MOCK_API !== "false";

const hybridBaseQuery: BaseQueryFn<string | AxiosBaseQueryArgs, unknown, unknown> = async (
  args
) => {
  const reqConfig =
    typeof args === "string"
      ? { url: args, method: "GET" as const }
      : {
          url: args.url,
          method: args.method || "GET",
          data: args.body,
          params: args.params,
        };

  if (USE_MOCK_API) {
    return handleMockPublicRequest(reqConfig.url, reqConfig.method, reqConfig.data);
  }

  try {
    const isFormData =
      typeof FormData !== "undefined" && reqConfig.data instanceof FormData;

    const result = await apiClient.request({
      url: reqConfig.url,
      method: reqConfig.method,
      data: reqConfig.data,
      params: reqConfig.params,
      headers: isFormData ? { "Content-Type": "multipart/form-data" } : undefined,
    });

    return { data: result.data };
  } catch (err: any) {
    return {
      error: {
        status: err?.status || 500,
        data: err?.data || { message: err?.message || "Request failed" },
      },
    };
  }
};

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: hybridBaseQuery,
  tagTypes: [
    "Category",
    "Service",
    "QuoteRequest",
    "ContactEnquiry",
    "Media",
    "Testimonial",
    "Setting",
    "Content",
    "Auth",
    "AdminStats",
    "AdminUser",
  ],
  endpoints: () => ({}),
});
