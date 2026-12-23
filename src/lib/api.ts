import {
  LOCAL_CATEGORIES,
  LOCAL_COUPONS,
  LOCAL_FINISHINGS,
  LOCAL_MATERIALS,
  LOCAL_PRODUCTS,
  calculateLocalPrice,
  getStoredOrders,
  handleLocalAuth,
  saveStoredOrders,
} from './localStore';
import { INITIAL_FAQS, INITIAL_TESTIMONIALS } from './initialCatalog';
import type { ArtworkFile, OrderRecord } from '../types';

export function getAuthToken(): string | null {
  return localStorage.getItem('idea_print_token');
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const [cleanPath, queryString] = path.split('?');
  const params = new URLSearchParams(queryString || '');
  const method = (options.method || 'GET').toUpperCase();
  const body =
    options.body && !(options.body instanceof FormData)
      ? JSON.parse(options.body as string)
      : {};

  // Purely standalone client-side routing (no backend API required)
  if (cleanPath === '/categories') {
    return LOCAL_CATEGORIES as unknown as T;
  }

  if (cleanPath === '/materials') {
    return LOCAL_MATERIALS as unknown as T;
  }

  if (cleanPath === '/finishings') {
    return LOCAL_FINISHINGS as unknown as T;
  }

  if (cleanPath === '/cms') {
    return {
      hero: {
        eyebrow: 'IDEA PRINT HOUSTON • PRINT YOUR IMAGINATION',
        headline: 'Bring Your Ideas to Life with Premium Printing.',
        subheadline:
          'Custom Banners, Standees, Signage, Road Signs, Floor Stickers, Business Cards & Promotional Materials.',
        primaryCta: 'Explore Products',
        secondaryCta: 'Start Custom Order',
        imageUrl: '/images/hero-press.jpg',
      },
      testimonials: INITIAL_TESTIMONIALS,
      faqs: INITIAL_FAQS,
    } as unknown as T;
  }

  if (cleanPath === '/products') {
    let list = [...LOCAL_PRODUCTS];
    const cat = params.get('category');
    const search = params.get('search');
    const bestSeller = params.get('bestSeller');
    const sort = params.get('sort');

    if (cat && cat !== 'all') {
      list = list.filter((p) => p.categorySlug === cat || p.categoryId === cat);
    }
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDesc.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          (p.categoryName?.toLowerCase().includes(q) ?? false),
      );
    }
    if (bestSeller === 'true') list = list.filter((p) => p.isBestSeller);
    if (sort === 'price_asc') list.sort((a, b) => a.basePrice - b.basePrice);
    else if (sort === 'price_desc') list.sort((a, b) => b.basePrice - a.basePrice);
    else if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);

    const limit = Number(params.get('limit') || 50);
    return list.slice(0, limit) as unknown as T;
  }

  if (cleanPath.startsWith('/products/')) {
    const slugOrId = cleanPath.replace('/products/', '');
    const found = LOCAL_PRODUCTS.find((p) => p.slug === slugOrId || p.id === slugOrId);
    if (!found) throw new Error('Product not found');
    return found as unknown as T;
  }

  if (cleanPath === '/pricing/calculate' && method === 'POST') {
    return calculateLocalPrice(body) as unknown as T;
  }

  if (cleanPath === '/artworks/upload' && method === 'POST') {
    const form = options.body as FormData;
    const file = form.get('file') as File | null;
    if (!file) throw new Error('No file selected');
    const artwork: ArtworkFile = {
      id: `art-${Date.now()}`,
      fileName: file.name,
      fileUrl: URL.createObjectURL(file),
      fileType: file.type || 'application/pdf',
      fileSize: file.size,
      status: 'PENDING_REVIEW',
      versions: [
        {
          id: `av-${Date.now()}`,
          version: 1,
          fileName: file.name,
          fileUrl: URL.createObjectURL(file),
          notes: 'Uploaded locally',
          createdAt: new Date().toISOString(),
        },
      ],
      createdAt: new Date().toISOString(),
    };
    return artwork as unknown as T;
  }

  if (cleanPath === '/coupons/validate' && method === 'POST') {
    const coupon = LOCAL_COUPONS.find(
      (c) => c.code.toUpperCase() === (body.code || '').trim().toUpperCase(),
    );
    if (!coupon) throw new Error('Invalid coupon code (try PRINT15 or WELCOME25)');
    const sub = Number(body.subtotal || 0);
    if (sub < coupon.minOrderValue) {
      throw new Error(`Minimum order of $${coupon.minOrderValue} required`);
    }
    let discountAmount =
      coupon.discountType === 'PERCENTAGE' ? (sub * coupon.discountValue) / 100 : coupon.discountValue;
    if (coupon.maxDiscount) discountAmount = Math.min(discountAmount, coupon.maxDiscount);
    return { code: coupon.code, discountAmount: Number(discountAmount.toFixed(2)), coupon } as unknown as T;
  }

  if (cleanPath === '/payment-settings') {
    return {
      referenceSource: 'https://imageledsolutions.com/',
      verificationStatus: 'PENDING_REFERENCE_VERIFICATION',
      notice:
        'Reference checkout payment methods from imageledsolutions.com are pending verification. No unverified gateways have been substituted.',
      configuredProviders: [
        {
          code: 'IMAGELED_VERIFIED_PLACEHOLDER',
          label: 'Reference Payment Gateway (Pending Verification)',
          description: 'Placeholder awaiting verified Image LED Solutions reference.',
          enabled: true,
          mode: 'PLACEHOLDER',
        },
      ],
    } as unknown as T;
  }

  if (cleanPath === '/orders' && method === 'GET') {
    const orders = getStoredOrders();
    const email = params.get('email');
    return (
      email ? orders.filter((o) => o.customerEmail.toLowerCase() === email.toLowerCase()) : orders
    ) as unknown as T;
  }

  if (cleanPath === '/orders' && method === 'POST') {
    const orders = getStoredOrders();
    const newOrder: OrderRecord = {
      id: `ord-${Date.now()}`,
      orderNumber: `IP-2026-${1043 + orders.length}`,
      customerName: body.customerName,
      customerEmail: body.customerEmail,
      customerPhone: body.customerPhone,
      status: 'PAYMENT_PENDING',
      paymentStatus: 'PENDING',
      paymentProvider: body.paymentProvider || 'IMAGELED_VERIFIED_PLACEHOLDER',
      transactionRef: `TXN-PLACEHOLDER-${Date.now().toString().slice(-6)}`,
      deliveryMethod: body.deliveryMethod,
      subtotal: body.subtotal,
      discountAmount: body.discountAmount || 0,
      taxAmount: body.taxAmount || 0,
      shippingAmount: body.shippingAmount || 0,
      grandTotal: body.grandTotal,
      items: body.items || [],
      timeline: [
        {
          status: 'NEW_ORDER',
          title: 'Order Recorded (Payment Pending Verification)',
          description: 'Saved locally without backend API.',
          actorName: body.customerName,
          createdAt: new Date().toISOString(),
        },
      ],
      createdAt: new Date().toISOString(),
    };
    saveStoredOrders([newOrder, ...orders]);
    return newOrder as unknown as T;
  }

  if (cleanPath.startsWith('/orders/')) {
    const orderNum = decodeURIComponent(cleanPath.replace('/orders/', ''));
    const found = getStoredOrders().find(
      (o) => o.orderNumber === orderNum || o.id === orderNum,
    );
    if (!found) throw new Error('Order not found');
    return found as unknown as T;
  }

  if (cleanPath.startsWith('/auth/')) {
    return handleLocalAuth(cleanPath, body) as unknown as T;
  }

  throw new Error(`Unsupported local route: ${cleanPath}`);
}
