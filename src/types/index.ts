export type UserRoleName =
  | 'Super Admin'
  | 'Administrator'
  | 'Sales Manager'
  | 'Order Manager'
  | 'Designer'
  | 'Production Manager'
  | 'Production Staff'
  | 'Accounts Manager'
  | 'Customer Support';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  userType: 'CUSTOMER' | 'STAFF';
  roleName?: string;
  permissions?: Record<string, string[]>;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
  seoTitle?: string;
  seoDescription?: string;
  isActive: boolean;
  displayOrder: number;
  productCount?: number;
}

export interface MaterialOption {
  id: string;
  name: string;
  code: string;
  description: string;
  pricePerSqFt: number;
  flatSurcharge: number;
  thickness?: string;
  durability?: string;
  isActive: boolean;
}

export interface FinishingOption {
  id: string;
  name: string;
  code: string;
  description: string;
  chargeType: 'FLAT' | 'PER_UNIT' | 'PER_SQFT';
  chargeAmount: number;
  isActive: boolean;
}

export interface StandardSize {
  label: string;
  widthIn: number;
  heightIn: number;
  priceOverride?: number;
}

export interface QuantityTier {
  minQty: number;
  discountPct: number;
}

export interface PricingRule {
  id: string;
  productId: string;
  pricingMode: 'FIXED' | 'AREA_AND_BASE' | 'PER_SQFT';
  basePrice: number;
  pricePerSqFt: number;
  customSizeMultiplier: number;
  expressSurchargePct: number;
  rushSurchargePct: number;
  quantityTiers: QuantityTier[];
  taxRatePct: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  sku: string;
  shortDesc: string;
  description: string;
  categoryId: string;
  categoryName?: string;
  categorySlug?: string;
  basePrice: number;
  minQuantity: number;
  isFeatured: boolean;
  isBestSeller: boolean;
  isCustomizable: boolean;
  isActive: boolean;
  images: string[];
  specifications: { key: string; value: string }[];
  standardSizes: StandardSize[];
  allowedMaterials: string[];
  allowedFinishings: string[];
  pricingRule?: PricingRule;
  rating: number;
  reviewCount: number;
}

export type ArtworkStatus =
  | 'PENDING_REVIEW'
  | 'APPROVED'
  | 'REJECTED'
  | 'REVISION_REQUESTED';

export interface ArtworkFile {
  id: string;
  fileName: string;
  fileUrl: string;
  fileType: string;
  fileSize: number;
  status: ArtworkStatus;
  adminNotes?: string;
  orderNumber?: string;
  customerName?: string;
  versions: {
    id: string;
    version: number;
    fileName: string;
    fileUrl: string;
    notes?: string;
    createdAt: string;
  }[];
  createdAt: string;
}

export interface PriceCalculationResult {
  unitPrice: number;
  areaSqFt: number;
  baseComponent: number;
  materialCharge: number;
  finishingCharge: number;
  speedSurcharge: number;
  discountPct: number;
  discountAmount: number;
  subtotal: number;
  estimatedTax: number;
  total: number;
}

export interface CartItem {
  id: string;
  productId: string;
  productName: string;
  productSlug: string;
  productImage: string;
  sizeLabel: string;
  widthIn: number;
  heightIn: number;
  materialCode: string;
  materialName: string;
  finishingCodes: string[];
  finishingNames: string[];
  quantity: number;
  productionSpeed: 'STANDARD' | 'EXPRESS' | 'RUSH';
  unitPrice: number;
  totalPrice: number;
  artwork?: ArtworkFile | null;
}

export type OrderStatus =
  | 'NEW_ORDER'
  | 'PAYMENT_PENDING'
  | 'PAYMENT_VERIFIED'
  | 'ARTWORK_REVIEW'
  | 'ARTWORK_APPROVED'
  | 'PRODUCTION_QUEUE'
  | 'PRINTING'
  | 'QUALITY_CHECK'
  | 'READY_FOR_DISPATCH'
  | 'SHIPPED'
  | 'DELIVERED'
  | 'CANCELLED'
  | 'REFUND_PROCESSING'
  | 'REFUNDED';

export interface OrderRecord {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  status: OrderStatus;
  paymentStatus: 'PENDING' | 'VERIFIED' | 'FAILED' | 'REFUNDED' | 'PARTIALLY_REFUNDED';
  paymentProvider: string;
  transactionRef?: string;
  deliveryMethod: string;
  trackingNumber?: string;
  subtotal: number;
  discountAmount: number;
  taxAmount: number;
  shippingAmount: number;
  grandTotal: number;
  items: {
    id: string;
    productName: string;
    quantity: number;
    sizeLabel: string;
    materialName: string;
    finishingNames: string[];
    productionSpeed: string;
    unitPrice: number;
    totalPrice: number;
    artworkStatus?: ArtworkStatus;
    artworkFileName?: string;
  }[];
  timeline: {
    status: string;
    title: string;
    description?: string;
    actorName?: string;
    createdAt: string;
  }[];
  createdAt: string;
}

export interface Coupon {
  id: string;
  code: string;
  description: string;
  discountType: 'PERCENTAGE' | 'FIXED';
  discountValue: number;
  minOrderValue: number;
  maxDiscount?: number;
  usageLimit?: number;
  usedCount: number;
  expiresAt?: string;
  isActive: boolean;
}
