import { baseApi } from "./base-api";

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  meta?: Record<string, any>;
  errors?: any;
}

export const publicApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPublicCategories: builder.query<any[], void>({
      query: () => "/public/categories",
      transformResponse: (response: ApiResponse<any[]>) => response.data,
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: "Category" as const, id })),
              { type: "Category", id: "LIST" },
            ]
          : [{ type: "Category", id: "LIST" }],
    }),

    getCategoryBySlug: builder.query<any, string>({
      query: (slug) => `/public/categories/${slug}`,
      transformResponse: (response: ApiResponse<any>) => response.data,
      providesTags: (_result, _error, slug) => [{ type: "Category", id: slug }],
    }),

    getPublicServices: builder.query<
      { items: any[]; total: number; page: number; limit: number; totalPages: number },
      {
        categorySlug?: string;
        categoryId?: string;
        search?: string;
        isFeatured?: boolean;
        page?: number;
        limit?: number;
        sortBy?: string;
        sortOrder?: string;
      } | void
    >({
      query: (params) => {
        const queryParams = new URLSearchParams();
        if (params) {
          if (params.categorySlug) queryParams.set("categorySlug", params.categorySlug);
          if (params.categoryId) queryParams.set("categoryId", params.categoryId);
          if (params.search) queryParams.set("search", params.search);
          if (params.isFeatured !== undefined) queryParams.set("featured", String(params.isFeatured));
          if (params.page) queryParams.set("page", String(params.page));
          if (params.limit) queryParams.set("limit", String(params.limit));
          if (params.sortBy) queryParams.set("sortBy", params.sortBy);
          if (params.sortOrder) queryParams.set("sortOrder", params.sortOrder);
        }
        const qs = queryParams.toString();
        return `/public/services${qs ? `?${qs}` : ""}`;
      },
      transformResponse: (response: ApiResponse<any[]>) => ({
        items: response.data,
        total: response.meta?.total || 0,
        page: response.meta?.page || 1,
        limit: response.meta?.limit || 12,
        totalPages: response.meta?.totalPages || 1,
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.items.map(({ id }) => ({ type: "Service" as const, id })),
              { type: "Service", id: "LIST" },
            ]
          : [{ type: "Service", id: "LIST" }],
    }),

    getServiceBySlug: builder.query<any, string>({
      query: (slug) => `/public/services/${slug}`,
      transformResponse: (response: ApiResponse<any>) => response.data,
      providesTags: (_result, _error, slug) => [{ type: "Service", id: slug }],
    }),

    getPublicContent: builder.query<any, void>({
      query: () => "/public/content",
      transformResponse: (response: ApiResponse<any>) => response.data,
      providesTags: ["Content", "Setting", "Testimonial"],
    }),

    submitQuoteRequest: builder.mutation<any, any>({
      query: (body) => ({
        url: "/public/quote-requests",
        method: "POST",
        body,
      }),
      invalidatesTags: [{ type: "QuoteRequest", id: "LIST" }, "AdminStats"],
    }),

    submitContactEnquiry: builder.mutation<any, any>({
      query: (body) => ({
        url: "/public/contact-enquiries",
        method: "POST",
        body,
      }),
      invalidatesTags: [{ type: "ContactEnquiry", id: "LIST" }, "AdminStats"],
    }),

    uploadArtwork: builder.mutation<any, FormData>({
      query: (formData) => ({
        url: "/public/uploads",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: [{ type: "Media", id: "LIST" }],
    }),

    lookupMyOrders: builder.query<any[], string>({
      query: (query) => `/public/my-orders?query=${encodeURIComponent(query)}`,
      transformResponse: (response: ApiResponse<any[]>) => response.data,
      providesTags: [{ type: "QuoteRequest", id: "LIST" }],
    }),
  }),
});

export const {
  useGetPublicCategoriesQuery,
  useGetCategoryBySlugQuery,
  useGetPublicServicesQuery,
  useGetServiceBySlugQuery,
  useGetPublicContentQuery,
  useSubmitQuoteRequestMutation,
  useSubmitContactEnquiryMutation,
  useUploadArtworkMutation,
  useLazyLookupMyOrdersQuery,
} = publicApi;
