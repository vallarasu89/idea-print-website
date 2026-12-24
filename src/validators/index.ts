import { z } from "zod";

export const contactEnquirySchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Please enter a valid email address").max(100),
  phone: z.string().max(30).optional().nullable(),
  subject: z.string().min(3, "Subject must be at least 3 characters").max(200),
  message: z.string().min(10, "Message must be at least 10 characters").max(3000),
});
export type ContactEnquiryInput = z.infer<typeof contactEnquirySchema>;

export const quoteRequestSchema = z.object({
  customer_name: z.string().min(2, "Full name must be at least 2 characters").max(100),
  customer_email: z.string().email("Please provide a valid email address").max(100),
  customer_phone: z.string().min(6, "Please provide a valid contact number").max(30),
  company_name: z.string().max(100).optional().nullable(),
  service_id: z.string().uuid("Invalid service selection").optional().nullable(),
  service_name: z.string().min(2, "Service name is required").max(150),
  category_name: z.string().max(100).optional().nullable(),
  quantity: z.preprocess(
    (v) => (v === "" || v === null || v === undefined ? undefined : Number(v)),
    z.number().int().positive("Quantity must be a positive number").optional()
  ),
  width: z.coerce.number({ invalid_type_error: "Width is required" }).positive("Width must be greater than 0"),
  height: z.coerce.number({ invalid_type_error: "Height is required" }).positive("Height must be greater than 0"),
  measurement_unit: z.enum(["mm", "cm", "in"]).default("mm").optional().nullable(),
  material_option: z.string().max(100).optional().nullable(),
  printing_sides: z.enum(["single_sided", "double_sided", "custom", "Single-sided", "Double-sided"]).optional().nullable(),
  colour_preference: z.string().max(100).optional().nullable(),
  finishing_options: z.array(z.string()).optional().default([]),
  preferred_completion_date: z.string().optional().nullable(),
  fulfilment_preference: z.string().max(100).optional().nullable(),
  additional_requirements: z.string().max(2000).optional().nullable(),
  attachment_ids: z.array(z.string().uuid()).optional().default([]),
  privacy_acknowledged: z.boolean().refine((val) => val === true, {
    message: "You must acknowledge the privacy policy to continue",
  }),
  idempotency_key: z.string().max(100).optional().nullable(),
});
export type QuoteRequestInput = z.infer<typeof quoteRequestSchema>;
