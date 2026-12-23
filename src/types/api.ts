export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  meta?: {
    total?: number;
    page?: number;
    limit?: number;
    totalPages?: number;
  };
}

export interface AdminUser {
  id: string;
  userId?: string;
  name: string;
  email: string;
  role: "super_admin" | "content_manager" | "enquiry_manager";
  is_active: boolean;
  last_login_at?: string | null;
  created_at?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  short_description?: string | null;
  description?: string | null;
  image_url?: string | null;
  is_active: boolean;
  display_order: number;
  meta_title?: string | null;
  meta_description?: string | null;
  services?: Service[];
}

export interface ServiceOption {
  id?: string;
  option_group: string;
  option_name: string;
  option_value: string;
  is_active: boolean;
  display_order: number;
}

export interface ServiceImage {
  id: string;
  image_url: string;
  alt_text?: string | null;
  display_order: number;
}

export interface Service {
  id: string;
  category_id: string;
  category?: Category;
  name: string;
  slug: string;
  short_description?: string | null;
  description?: string | null;
  cover_image_url?: string | null;
  status: "draft" | "published" | "archived";
  is_featured: boolean;
  display_order: number;
  minimum_quantity?: number | null;
  specifications?: Record<string, any>;
  options?: ServiceOption[];
  images?: ServiceImage[];
  meta_title?: string | null;
  meta_description?: string | null;
}

export interface MediaAsset {
  id: string;
  assetId?: string;
  original_filename: string;
  originalFilename?: string;
  detected_mime_type: string;
  file_extension: string;
  size_bytes: number;
  sizeBytes?: number;
  created_at?: string;
}

export interface QuoteRequest {
  id: string;
  reference_number: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  company_name?: string | null;
  service_id?: string | null;
  service?: { id: string; name: string; slug: string };
  service_name_snapshot: string;
  category_name_snapshot?: string | null;
  quantity?: number | null;
  width?: number | null;
  height?: number | null;
  measurement_unit?: string | null;
  material_option?: string | null;
  printing_sides?: string | null;
  colour_preference?: string | null;
  finishing_options: string[];
  preferred_completion_date?: string | null;
  fulfilment_preference?: string | null;
  additional_requirements?: string | null;
  status: "new" | "under_review" | "awaiting_customer" | "responded" | "closed" | "spam" | "paid" | "confirmed";
  admin_notes?: string | null;
  assigned_admin_id?: string | null;
  attachments?: MediaAsset[];
  order_type?: "quote" | "order";
  delivery_address?: {
    street?: string;
    venue_or_apt?: string;
    city?: string;
    state?: string;
    postcode?: string;
    notes?: string;
  } | null;
  payment_method?: "bank_transfer" | "upi_qr" | null;
  payment_reference?: string | null;
  payment_receipt_filename?: string | null;
  payment_amount?: number | null;
  email_verified?: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface ContactEnquiry {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  subject: string;
  message: string;
  status: "new" | "in_progress" | "replied" | "closed";
  admin_notes?: string | null;
  created_at?: string;
}

export interface Testimonial {
  id: string;
  customer_name: string;
  company_name?: string | null;
  testimonial_text: string;
  rating: number;
  avatar_url?: string | null;
  is_published: boolean;
  display_order: number;
}
