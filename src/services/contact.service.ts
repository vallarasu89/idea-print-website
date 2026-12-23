import { apiClient } from "./api";
import type { ApiResponse, ContactEnquiry } from "@/types/api";

export const contactService = {
  async submitEnquiry(payload: {
    name: string;
    email: string;
    phone?: string;
    subject: string;
    message: string;
  }) {
    const res = await apiClient.post<ApiResponse<ContactEnquiry>>(
      "/public/contact-enquiries",
      payload
    );
    return res.data.data;
  },
};
