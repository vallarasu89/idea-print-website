import type {
  ArtworkFile,
  Category,
  Coupon,
  FinishingOption,
  MaterialOption,
  OrderRecord,
  PriceCalculationResult,
  Product,
  User,
} from '../types';
import { INITIAL_CATEGORIES } from './initialCatalog';

export const LOCAL_CATEGORIES: Category[] = [
  ...INITIAL_CATEGORIES,
  {
    id: 'cat-posters',
    name: 'Posters',
    slug: 'posters',
    description: 'Gallery-grade satin, gloss, and archival matte posters.',
    imageUrl: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&q=80',
    isActive: true,
    displayOrder: 8,
    productCount: 3,
  },
  {
    id: 'cat-vehicle-graphics',
    name: 'Vehicle & Truck Wraps',
    slug: 'vehicle-graphics',
    description: 'Cast 3M fleet wraps, box-truck banners, and magnetic vehicle signs.',
    imageUrl: '/images/upload-road-fleet.jpg',
    isActive: true,
    displayOrder: 9,
    productCount: 3,
  },
];

export const LOCAL_MATERIALS: MaterialOption[] = [
  {
    id: 'mat-13oz-vinyl',
    name: '13oz Standard Scrim Vinyl',
    code: 'VINYL_13OZ',
    description: 'All-weather matte/gloss scrim vinyl for indoor & outdoor banners.',
    pricePerSqFt: 2.5,
    flatSurcharge: 0,
    thickness: '13 oz',
    durability: '3–5 years outdoor',
    isActive: true,
  },
  {
    id: 'mat-18oz-flex',
    name: '18oz Heavy-Duty Blockout Flex',
    code: 'FLEX_18OZ',
    description: 'Double-sided opaque blockout vinyl for high-wind installations.',
    pricePerSqFt: 4.25,
    flatSurcharge: 0,
    thickness: '18 oz',
    durability: '5+ years outdoor',
    isActive: true,
  },
  {
    id: 'mat-fabric',
    name: '9oz Wrinkle-Free Tension Fabric',
    code: 'FABRIC_9OZ',
    description: 'Dye-sublimated soft polyester fabric with zero glare.',
    pricePerSqFt: 4.8,
    flatSurcharge: 5,
    thickness: '9 oz',
    durability: 'Indoor / Washable',
    isActive: true,
  },
  {
    id: 'mat-16pt-card',
    name: '16pt Silk Matte Cardstock',
    code: 'CARD_16PT',
    description: 'Crisp, rigid commercial cardstock with smooth satin-matte coating.',
    pricePerSqFt: 0,
    flatSurcharge: 0,
    thickness: '16 pt',
    durability: 'Archival Indoor',
    isActive: true,
  },
  {
    id: 'mat-32pt-cotton',
    name: '32pt Ultra-Thick Cotton Edge',
    code: 'CARD_32PT',
    description: 'Triple-layered luxury cotton stock for executive business cards.',
    pricePerSqFt: 0,
    flatSurcharge: 28,
    thickness: '32 pt',
    durability: 'Executive Grade',
    isActive: true,
  },
  {
    id: 'mat-pvc-3mm',
    name: '3mm Rigid Sintra PVC Board',
    code: 'PVC_3MM',
    description: 'Lightweight expanded rigid PVC board for retail & site signage.',
    pricePerSqFt: 5.5,
    flatSurcharge: 0,
    thickness: '3 mm',
    durability: '5 years indoor/outdoor',
    isActive: true,
  },
  {
    id: 'mat-coroplast',
    name: '4mm Corrugated Coroplast',
    code: 'CORO_4MM',
    description: 'Fluted polypropylene weatherproof board for yard & road signs.',
    pricePerSqFt: 3.4,
    flatSurcharge: 0,
    thickness: '4 mm',
    durability: '2–3 years outdoor',
    isActive: true,
  },
  {
    id: 'mat-cast-vinyl',
    name: '3M Cast Vinyl / 30-Mil Magnet',
    code: 'CAST_VINYL',
    description: 'Conformable air-release vinyl & heavy-duty magnetic sheets for vehicles/floors.',
    pricePerSqFt: 6.75,
    flatSurcharge: 0,
    thickness: '2 mil + lam',
    durability: '7+ years outdoor',
    isActive: true,
  },
];

export const LOCAL_FINISHINGS: FinishingOption[] = [
  { id: 'fin-none', name: 'Standard Trim (Clean Cut)', code: 'CLEAN_CUT', description: 'Precision trim to exact dimensions.', chargeType: 'FLAT', chargeAmount: 0, isActive: true },
  { id: 'fin-hemming', name: 'Reinforced Heat-Welded Hemming', code: 'HEMMING', description: '1-inch folded perimeter weld.', chargeType: 'PER_UNIT', chargeAmount: 6, isActive: true },
  { id: 'fin-eyelets', name: 'Brass Grommets / Eyelets (Every 24")', code: 'EYELETS', description: 'Heavy-duty #2 brass grommets.', chargeType: 'PER_UNIT', chargeAmount: 4, isActive: true },
  { id: 'fin-pole-pockets', name: '3" Top & Bottom Pole Pockets', code: 'POLE_POCKETS', description: 'Sleeve pockets for pole mounting.', chargeType: 'PER_UNIT', chargeAmount: 10, isActive: true },
  { id: 'fin-soft-touch', name: 'Velvet Soft-Touch Lamination', code: 'SOFT_TOUCH', description: 'Tactile anti-scuff matte lamination.', chargeType: 'FLAT', chargeAmount: 14, isActive: true },
  { id: 'fin-spot-uv', name: 'Raised Spot UV Accent', code: 'SPOT_UV', description: 'High-gloss raised polymer coating.', chargeType: 'FLAT', chargeAmount: 24, isActive: true },
  { id: 'fin-h-stakes', name: 'Galvanized Steel H-Stakes Included', code: 'H_STAKES', description: '10"x30" wire ground stakes.', chargeType: 'PER_UNIT', chargeAmount: 2.5, isActive: true },
];

export const LOCAL_PRODUCTS: Product[] = [
  {
    id: 'prod-custom-vinyl-banner',
    name: 'Custom Commercial Vinyl Banner',
    slug: 'custom-commercial-vinyl-banner',
    sku: 'IP-BNR-001',
    shortDesc: 'UV-cured full-color indoor & outdoor banners with custom dimensions, hemming, and brass grommets.',
    description: 'Printed at 1440 DPI with weatherproof UV-curable inks on 13oz scrim vinyl, 18oz blockout flex, or wrinkle-free tension fabric.',
    categoryId: 'cat-banners',
    categoryName: 'Banners',
    categorySlug: 'banners-large-format',
    basePrice: 24.0,
    minQuantity: 1,
    isFeatured: true,
    isBestSeller: true,
    isCustomizable: true,
    isActive: true,
    images: ['/images/upload-banners.jpg', '/images/hero-press.jpg'],
    specifications: [
      { key: 'Print Resolution', value: '1440 x 1440 DPI UV-Cured' },
      { key: 'Color Profile', value: 'CMYK + Pantone Matching' },
      { key: 'Bleed', value: '0.25 in on all sides' },
    ],
    standardSizes: [
      { label: '2 ft x 4 ft (24" x 48")', widthIn: 24, heightIn: 48 },
      { label: '3 ft x 6 ft (36" x 72")', widthIn: 36, heightIn: 72 },
      { label: '4 ft x 8 ft (48" x 96")', widthIn: 48, heightIn: 96 },
    ],
    allowedMaterials: ['VINYL_13OZ', 'FLEX_18OZ', 'FABRIC_9OZ'],
    allowedFinishings: ['CLEAN_CUT', 'HEMMING', 'EYELETS', 'POLE_POCKETS'],
    pricingRule: {
      id: 'pr-1',
      productId: 'prod-custom-vinyl-banner',
      pricingMode: 'AREA_AND_BASE',
      basePrice: 12,
      pricePerSqFt: 1.75,
      customSizeMultiplier: 1.1,
      expressSurchargePct: 35,
      rushSurchargePct: 60,
      quantityTiers: [{ minQty: 5, discountPct: 8 }, { minQty: 15, discountPct: 15 }],
      taxRatePct: 8.25,
    },
    rating: 4.9,
    reviewCount: 142,
  },
  {
    id: 'prod-executive-business-cards',
    name: 'Executive Business Cards',
    slug: 'executive-business-cards',
    sku: 'IP-BC-002',
    shortDesc: 'Precision-trimmed 16pt silk or 32pt cotton cards with optional soft-touch & raised Spot UV.',
    description: 'Commercial offset-quality business cards in standard US or square formats with Velvet Soft-Touch lamination and Spot UV.',
    categoryId: 'cat-business-cards',
    categoryName: 'Business Cards',
    categorySlug: 'business-cards',
    basePrice: 39.0,
    minQuantity: 100,
    isFeatured: true,
    isBestSeller: true,
    isCustomizable: true,
    isActive: true,
    images: ['/images/business-cards.jpg'],
    specifications: [
      { key: 'Print Method', value: 'Indigo Digital / Commercial Offset' },
      { key: 'Color', value: 'Full Color 4/4 (Double-Sided)' },
    ],
    standardSizes: [
      { label: 'Standard US (3.5" x 2")', widthIn: 3.5, heightIn: 2 },
      { label: 'Square (2.5" x 2.5")', widthIn: 2.5, heightIn: 2.5 },
    ],
    allowedMaterials: ['CARD_16PT', 'CARD_32PT'],
    allowedFinishings: ['CLEAN_CUT', 'SOFT_TOUCH', 'SPOT_UV'],
    pricingRule: {
      id: 'pr-2',
      productId: 'prod-executive-business-cards',
      pricingMode: 'FIXED',
      basePrice: 0.39,
      pricePerSqFt: 0,
      customSizeMultiplier: 1.15,
      expressSurchargePct: 30,
      rushSurchargePct: 55,
      quantityTiers: [{ minQty: 250, discountPct: 12 }, { minQty: 500, discountPct: 22 }],
      taxRatePct: 8.25,
    },
    rating: 5.0,
    reviewCount: 218,
  },
  {
    id: 'prod-pvc-sign-board',
    name: 'Rigid PVC & Coroplast Sign Boards',
    slug: 'rigid-pvc-sign-boards',
    sku: 'IP-SGN-003',
    shortDesc: 'Direct-to-substrate UV flatbed printed rigid boards for real estate, road signs & retail.',
    description: 'Flatbed UV-printed directly onto 3mm Sintra PVC or 4mm Coroplast with optional steel H-stakes.',
    categoryId: 'cat-signage',
    categoryName: 'Signage',
    categorySlug: 'sign-boards',
    basePrice: 15.0,
    minQuantity: 1,
    isFeatured: true,
    isBestSeller: true,
    isCustomizable: true,
    isActive: true,
    images: ['/images/upload-signage.jpg'],
    specifications: [
      { key: 'Printing', value: 'Direct UV Flatbed' },
      { key: 'Weatherproof', value: '100% Waterproof' },
    ],
    standardSizes: [
      { label: '18" x 24" (Yard / Road Sign)', widthIn: 18, heightIn: 24 },
      { label: '24" x 36" (Retail Display)', widthIn: 24, heightIn: 36 },
      { label: '36" x 48" (Site Board)', widthIn: 36, heightIn: 48 },
    ],
    allowedMaterials: ['PVC_3MM', 'CORO_4MM'],
    allowedFinishings: ['CLEAN_CUT', 'EYELETS', 'H_STAKES'],
    pricingRule: {
      id: 'pr-3',
      productId: 'prod-pvc-sign-board',
      pricingMode: 'AREA_AND_BASE',
      basePrice: 10,
      pricePerSqFt: 1.8,
      customSizeMultiplier: 1.12,
      expressSurchargePct: 35,
      rushSurchargePct: 60,
      quantityTiers: [{ minQty: 10, discountPct: 10 }, { minQty: 25, discountPct: 18 }],
      taxRatePct: 8.25,
    },
    rating: 4.8,
    reviewCount: 94,
  },
  {
    id: 'prod-retractable-stand',
    name: 'Retractable Standee & Trade Show Display',
    slug: 'retractable-trade-show-banner-stand',
    sku: 'IP-TSD-004',
    shortDesc: 'Anodized aluminum cassette standee with curl-free tension fabric or matte vinyl graphic.',
    description: 'Includes heavy-duty weighted aluminum base, padded nylon carry bag, and high-resolution printed graphic.',
    categoryId: 'cat-standee',
    categoryName: 'Standee',
    categorySlug: 'trade-show-displays',
    basePrice: 149.0,
    minQuantity: 1,
    isFeatured: true,
    isBestSeller: true,
    isCustomizable: true,
    isActive: true,
    images: ['/images/upload-standee.jpg'],
    specifications: [
      { key: 'Hardware', value: 'Anodized Aluminum Retractable Base' },
      { key: 'Setup Time', value: 'Under 60 Seconds' },
    ],
    standardSizes: [
      { label: '33" x 80" (Standard Roll-Up)', widthIn: 33, heightIn: 80 },
      { label: '36" x 92" (Tall Executive)', widthIn: 36, heightIn: 92 },
    ],
    allowedMaterials: ['FABRIC_9OZ', 'VINYL_13OZ'],
    allowedFinishings: ['CLEAN_CUT'],
    pricingRule: {
      id: 'pr-4',
      productId: 'prod-retractable-stand',
      pricingMode: 'AREA_AND_BASE',
      basePrice: 75,
      pricePerSqFt: 2.0,
      customSizeMultiplier: 1.0,
      expressSurchargePct: 30,
      rushSurchargePct: 50,
      quantityTiers: [{ minQty: 3, discountPct: 8 }],
      taxRatePct: 8.25,
    },
    rating: 4.9,
    reviewCount: 77,
  },
  {
    id: 'prod-truck-banner-magnetic',
    name: 'Commercial Truck Banner & Magnetic Signs',
    slug: 'commercial-truck-banner-magnetic-signs',
    sku: 'IP-TRK-009',
    shortDesc: 'Heavy-duty 3M cast vinyl box-truck banners, fleet wraps, and removable magnetic vehicle signs.',
    description: 'UV-laminated 3M cast vinyl truck side banners and 30-mil heavy-duty magnetic door signs built for highway durability.',
    categoryId: 'cat-vehicle-graphics',
    categoryName: 'Vehicle & Truck Wraps',
    categorySlug: 'vehicle-graphics',
    basePrice: 125.0,
    minQuantity: 1,
    isFeatured: true,
    isBestSeller: true,
    isCustomizable: true,
    isActive: true,
    images: ['/images/upload-road-fleet.jpg'],
    specifications: [
      { key: 'Material', value: '3M Controltac Cast Vinyl / 30-Mil Magnet' },
      { key: 'Durability', value: '7+ Years Outdoor Highway Grade' },
    ],
    standardSizes: [
      { label: '12" x 24" Magnetic Door Sign', widthIn: 12, heightIn: 24 },
      { label: '18" x 24" Heavy-Duty Magnet', widthIn: 18, heightIn: 24 },
      { label: '48" x 96" Box Truck Side Banner', widthIn: 48, heightIn: 96 },
    ],
    allowedMaterials: ['CAST_VINYL', 'FLEX_18OZ'],
    allowedFinishings: ['CLEAN_CUT', 'HEMMING', 'EYELETS'],
    pricingRule: {
      id: 'pr-9',
      productId: 'prod-truck-banner-magnetic',
      pricingMode: 'AREA_AND_BASE',
      basePrice: 35,
      pricePerSqFt: 4.5,
      customSizeMultiplier: 1.1,
      expressSurchargePct: 35,
      rushSurchargePct: 60,
      quantityTiers: [{ minQty: 2, discountPct: 10 }, { minQty: 6, discountPct: 18 }],
      taxRatePct: 8.25,
    },
    rating: 5.0,
    reviewCount: 68,
  },
  {
    id: 'prod-floor-stickers',
    name: 'Anti-Slip Floor Stickers & Window Decals',
    slug: 'anti-slip-floor-stickers-window-decals',
    sku: 'IP-STK-006',
    shortDesc: 'Contour die-cut waterproof floor decals, storefront window wraps, and custom stickers.',
    description: 'Custom contour-cut to any logo or artwork silhouette with UL-rated anti-slip laminate.',
    categoryId: 'cat-floor-stickers',
    categoryName: 'Floor Stickers',
    categorySlug: 'stickers-labels',
    basePrice: 29.0,
    minQuantity: 10,
    isFeatured: true,
    isBestSeller: false,
    isCustomizable: true,
    isActive: true,
    images: ['/images/upload-stickers.jpg'],
    specifications: [
      { key: 'Cutting', value: 'Optical Contour Die-Cut' },
      { key: 'Adhesive', value: 'Permanent or Removable' },
    ],
    standardSizes: [
      { label: '12" x 12" Floor Decal', widthIn: 12, heightIn: 12 },
      { label: '24" x 24" Retail Floor Graphic', widthIn: 24, heightIn: 24 },
    ],
    allowedMaterials: ['CAST_VINYL'],
    allowedFinishings: ['CLEAN_CUT', 'SOFT_TOUCH'],
    pricingRule: {
      id: 'pr-6',
      productId: 'prod-floor-stickers',
      pricingMode: 'FIXED',
      basePrice: 2.9,
      pricePerSqFt: 0,
      customSizeMultiplier: 1.15,
      expressSurchargePct: 30,
      rushSurchargePct: 50,
      quantityTiers: [{ minQty: 50, discountPct: 18 }],
      taxRatePct: 8.25,
    },
    rating: 4.9,
    reviewCount: 112,
  },
  {
    id: 'prod-promo-kit',
    name: 'Custom Promotional Merchandise Kit',
    slug: 'custom-promotional-merchandise-kit',
    sku: 'IP-PRM-007',
    shortDesc: 'Branded ceramic mugs, lanyards, pens, USB drives & desk flags for corporate events.',
    description: 'Full-color custom branded promotional merchandise tailored for trade shows, onboarding, and client gifting.',
    categoryId: 'cat-promotional',
    categoryName: 'Promotional Materials',
    categorySlug: 'promotional-products',
    basePrice: 45.0,
    minQuantity: 25,
    isFeatured: true,
    isBestSeller: false,
    isCustomizable: true,
    isActive: true,
    images: ['/images/upload-promo.jpg'],
    specifications: [
      { key: 'Imprint', value: 'Full-Color Sublimation & UV Print' },
    ],
    standardSizes: [{ label: 'Standard Corporate Kit', widthIn: 10, heightIn: 10 }],
    allowedMaterials: ['CARD_16PT'],
    allowedFinishings: ['CLEAN_CUT'],
    pricingRule: {
      id: 'pr-7',
      productId: 'prod-promo-kit',
      pricingMode: 'FIXED',
      basePrice: 1.8,
      pricePerSqFt: 0,
      customSizeMultiplier: 1.0,
      expressSurchargePct: 30,
      rushSurchargePct: 50,
      quantityTiers: [{ minQty: 100, discountPct: 15 }],
      taxRatePct: 8.25,
    },
    rating: 4.9,
    reviewCount: 54,
  },
];

export const LOCAL_COUPONS: Coupon[] = [
  {
    id: 'coup-1',
    code: 'PRINT15',
    description: '15% off commercial printing orders over $150',
    discountType: 'PERCENTAGE',
    discountValue: 15,
    minOrderValue: 150,
    maxDiscount: 250,
    usageLimit: 500,
    usedCount: 42,
    isActive: true,
  },
  {
    id: 'coup-2',
    code: 'WELCOME25',
    description: '$25 off your first custom print order over $100',
    discountType: 'FIXED',
    discountValue: 25,
    minOrderValue: 100,
    maxDiscount: 25,
    usageLimit: 1000,
    usedCount: 118,
    isActive: true,
  },
];

export const DEFAULT_ORDERS: OrderRecord[] = [
  {
    id: 'ord-1001',
    orderNumber: 'IP-2026-1042',
    customerName: 'Daniel Mercer',
    customerEmail: 'customer@ideaprint.com',
    customerPhone: '+1 (713) 555-0148',
    status: 'PRINTING',
    paymentStatus: 'VERIFIED',
    paymentProvider: 'IMAGELED_VERIFIED_PLACEHOLDER',
    transactionRef: 'TXN-REF-90421',
    deliveryMethod: 'Commercial Ground Freight',
    trackingNumber: '1Z999AA10123456784',
    subtotal: 268.0,
    discountAmount: 40.2,
    taxAmount: 18.79,
    shippingAmount: 0,
    grandTotal: 246.59,
    items: [
      {
        id: 'oi-1',
        productName: 'Custom Commercial Vinyl Banner',
        quantity: 2,
        sizeLabel: '4 ft x 8 ft (48" x 96")',
        materialName: '18oz Heavy-Duty Blockout Flex',
        finishingNames: ['Reinforced Heat-Welded Hemming', 'Brass Grommets'],
        productionSpeed: 'STANDARD',
        unitPrice: 134.0,
        totalPrice: 268.0,
        artworkStatus: 'APPROVED',
        artworkFileName: 'grand-opening-banner-v2.pdf',
      },
    ],
    timeline: [
      {
        status: 'NEW_ORDER',
        title: 'Order Placed',
        description: 'Order IP-2026-1042 submitted online.',
        actorName: 'Daniel Mercer',
        createdAt: '2026-12-20T09:15:00Z',
      },
      {
        status: 'PRINTING',
        title: 'On UV Press #2',
        description: 'Large-format UV curing in progress.',
        actorName: 'Production Floor',
        createdAt: '2026-12-22T14:10:00Z',
      },
    ],
    createdAt: '2026-12-20T09:15:00Z',
  },
];

export function calculateLocalPrice(params: {
  productId: string;
  widthIn: number;
  heightIn: number;
  isCustomSize: boolean;
  materialCode: string;
  finishingCodes: string[];
  quantity: number;
  productionSpeed: 'STANDARD' | 'EXPRESS' | 'RUSH';
}): PriceCalculationResult {
  const product = LOCAL_PRODUCTS.find((p) => p.id === params.productId) || LOCAL_PRODUCTS[0];
  const rule = product.pricingRule!;
  const mat = LOCAL_MATERIALS.find((m) => m.code === params.materialCode) || LOCAL_MATERIALS[0];
  const fins = LOCAL_FINISHINGS.filter((f) => params.finishingCodes.includes(f.code));

  const areaSqFt = Math.max(0.25, Number(((params.widthIn * params.heightIn) / 144).toFixed(2)));
  const mult = params.isCustomSize ? rule.customSizeMultiplier : 1;

  let baseComponent = rule.basePrice;
  if (rule.pricingMode === 'PER_SQFT') {
    baseComponent = areaSqFt * rule.pricePerSqFt * mult;
  } else if (rule.pricingMode === 'AREA_AND_BASE') {
    baseComponent = (rule.basePrice + areaSqFt * rule.pricePerSqFt) * mult;
  }

  const materialCharge = mat.flatSurcharge + areaSqFt * mat.pricePerSqFt;
  let singleFin = 0;
  let flatFin = 0;
  for (const f of fins) {
    if (f.chargeType === 'FLAT') flatFin += f.chargeAmount;
    else if (f.chargeType === 'PER_SQFT') singleFin += f.chargeAmount * areaSqFt;
    else singleFin += f.chargeAmount;
  }

  const rawSubtotal = (baseComponent + materialCharge + singleFin) * params.quantity + flatFin;
  let discountPct = 0;
  for (const tier of [...rule.quantityTiers].sort((a, b) => b.minQty - a.minQty)) {
    if (params.quantity >= tier.minQty) {
      discountPct = tier.discountPct;
      break;
    }
  }
  const discountAmount = Number(((rawSubtotal * discountPct) / 100).toFixed(2));
  const afterDisc = rawSubtotal - discountAmount;
  const speedPct =
    params.productionSpeed === 'EXPRESS'
      ? rule.expressSurchargePct
      : params.productionSpeed === 'RUSH'
        ? rule.rushSurchargePct
        : 0;
  const speedSurcharge = Number(((afterDisc * speedPct) / 100).toFixed(2));
  const subtotal = Number((afterDisc + speedSurcharge).toFixed(2));
  const estimatedTax = Number(((subtotal * rule.taxRatePct) / 100).toFixed(2));

  return {
    unitPrice: Number((subtotal / Math.max(1, params.quantity)).toFixed(2)),
    areaSqFt,
    baseComponent: Number(baseComponent.toFixed(2)),
    materialCharge: Number(materialCharge.toFixed(2)),
    finishingCharge: Number((singleFin * params.quantity + flatFin).toFixed(2)),
    speedSurcharge,
    discountPct,
    discountAmount,
    subtotal,
    estimatedTax,
    total: Number((subtotal + estimatedTax).toFixed(2)),
  };
}

export function getStoredOrders(): OrderRecord[] {
  try {
    const raw = localStorage.getItem('idea_print_orders');
    return raw ? JSON.parse(raw) : DEFAULT_ORDERS;
  } catch {
    return DEFAULT_ORDERS;
  }
}

export function saveStoredOrders(orders: OrderRecord[]): void {
  localStorage.setItem('idea_print_orders', JSON.stringify(orders));
}

export function handleLocalAuth(path: string, body: Record<string, string>): { accessToken: string; user: User } {
  if (path === '/auth/register') {
    return {
      accessToken: `local-token-${Date.now()}`,
      user: {
        id: `user-${Date.now()}`,
        email: body.email,
        firstName: body.firstName || 'Customer',
        lastName: body.lastName || 'User',
        userType: 'CUSTOMER',
      },
    };
  }
  const email = (body.email || '').toLowerCase();
  if (email === 'admin@ideaprint.com') {
    return {
      accessToken: 'local-admin-token',
      user: {
        id: 'user-admin-1',
        email: 'admin@ideaprint.com',
        firstName: 'Victoria',
        lastName: 'Sterling',
        userType: 'STAFF',
        roleName: 'Super Admin',
      },
    };
  }
  return {
    accessToken: 'local-customer-token',
    user: {
      id: 'user-cust-1',
      email: email || 'customer@ideaprint.com',
      firstName: 'Daniel',
      lastName: 'Mercer',
      userType: 'CUSTOMER',
    },
  };
}

export type { ArtworkFile };
