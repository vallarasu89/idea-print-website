import type { Category, Service, Testimonial, QuoteRequest, ContactEnquiry, MediaAsset } from "@/types/api";

const STORAGE_KEY = "idea_print_mock_db_v1";

export const SEED_CATEGORIES: Category[] = [
  {
    id: "cat-business-cards",
    name: "Business Cards",
    slug: "business-cards",
    short_description: "16pt & 18pt luxury card stocks, matte, gloss & foil finishes",
    description: "Make a lasting first impression with precision offset CMYK business cards on 350gsm–450gsm FSC-certified stocks.",
    image_url: "/images/categories/business-cards.svg",
    is_active: true,
    display_order: 1,
  },
  {
    id: "cat-flyers-brochures",
    name: "Flyers & Brochures",
    slug: "flyers-brochures",
    short_description: "A4, A5, DL flyers and tri-fold brochures for high-impact campaigns",
    description: "Vibrant full-colour flyers and folded brochures printed on gloss or silk art paper.",
    image_url: "/images/categories/flyers.svg",
    is_active: true,
    display_order: 2,
  },
  {
    id: "cat-banners-posters",
    name: "Banners & Posters",
    slug: "banners-posters",
    short_description: "Pull-up banners, vinyl signage, and A0–A3 retail posters",
    description: "Large-format exhibition displays, pull-up stands, and indoor/outdoor posters with UV-resistant inks.",
    image_url: "/images/categories/banners.svg",
    is_active: true,
    display_order: 3,
  },
  {
    id: "cat-stickers-labels",
    name: "Stickers & Labels",
    slug: "stickers-labels",
    short_description: "Die-cut vinyl stickers, circle labels, and product packaging seals",
    description: "Weatherproof vinyl stickers and custom roll labels for bottles, boxes, and brand merch.",
    image_url: "/images/categories/stickers.svg",
    is_active: true,
    display_order: 4,
  },
  {
    id: "cat-packaging",
    name: "Packaging",
    slug: "packaging",
    short_description: "Custom mailer boxes, retail cartons, and branded sleeves",
    description: "Custom structural packaging and corrugated mailer boxes engineered for unboxing impact.",
    image_url: "/images/categories/packaging.svg",
    is_active: true,
    display_order: 5,
  },
  {
    id: "cat-promotional",
    name: "Promotional",
    slug: "promotional",
    short_description: "Branded corporate merch, tote bags, pens, and event giveaways",
    description: "Custom-branded promotional merchandise for conferences, trade shows, and client gifting.",
    image_url: "/images/categories/promotional.svg",
    is_active: true,
    display_order: 6,
  },
  {
    id: "cat-letterheads",
    name: "Letterheads",
    slug: "letterheads",
    short_description: "100gsm & 120gsm laser-safe bond corporate stationery",
    description: "Crisp corporate letterheads, with-compliments slips, and presentation folders.",
    image_url: "/images/categories/letterheads.svg",
    is_active: true,
    display_order: 7,
  },
];

export const SEED_SERVICES: Service[] = [
  {
    id: "svc-matte-cards",
    category_id: "cat-business-cards",
    name: "16pt Matte Business Cards",
    slug: "16pt-matte-business-cards",
    short_description: "Silky matte aqueous finish on thick 350gsm FSC-certified stock",
    description: "Our signature commercial business card. Printed on 16pt (350gsm) FSC-certified artboard with double-sided matte aqueous coating for a refined, glare-free feel.",
    cover_image_url: "/images/products/matte-cards.svg",
    status: "published",
    is_featured: true,
    display_order: 1,
    minimum_quantity: 100,
    specifications: {
      dimensions: "89 × 51mm (Standard AU)",
      card_weight: "16pt / 350gsm FSC Artboard",
      coating: "Matte aqueous both sides",
      print_method: "Heidelberg Offset CMYK",
      bleed_area: "3mm all edges",
      safe_zone: "3mm inside trim",
      resolution: "300 DPI minimum",
      colour_mode: "CMYK",
    },
  },
  {
    id: "svc-gloss-cards",
    category_id: "cat-business-cards",
    name: "18pt High-Gloss Business Cards",
    slug: "18pt-high-gloss-business-cards",
    short_description: "Mirror-shine UV gloss coating with ultra-vivid colour pop",
    description: "Heavyweight 18pt stock finished with high-gloss UV coating that makes photography and rich brand colours stand out.",
    cover_image_url: "/images/products/gloss-cards.svg",
    status: "published",
    is_featured: true,
    display_order: 2,
    minimum_quantity: 100,
    specifications: {
      dimensions: "89 × 51mm",
      card_weight: "18pt / 400gsm",
      coating: "High-Gloss UV",
      print_method: "Offset CMYK",
    },
  },
  {
    id: "svc-a5-flyers",
    category_id: "cat-flyers-brochures",
    name: "A5 Full Colour Flyers",
    slug: "a5-full-colour-flyers",
    short_description: "150gsm gloss or silk art paper, ideal for letterbox & event drops",
    description: "Crisp A5 promotional flyers printed double-sided in full CMYK on 150gsm sustainable art paper.",
    cover_image_url: "/images/products/flyers.svg",
    status: "published",
    is_featured: true,
    display_order: 3,
    minimum_quantity: 250,
    specifications: {
      dimensions: "148 × 210mm (A5)",
      paper_weight: "150gsm Gloss / Silk",
      print_method: "Offset & Digital CMYK",
    },
  },
  {
    id: "svc-trifold-brochures",
    category_id: "cat-flyers-brochures",
    name: "Tri-Fold Marketing Brochures",
    slug: "tri-fold-marketing-brochures",
    short_description: "Machine-creased A4 or DL brochures on 170gsm silk stock",
    description: "Professionally scored and machine-folded 6-panel brochures for menus, capability statements, and product guides.",
    cover_image_url: "/images/products/brochures.svg",
    status: "published",
    is_featured: false,
    display_order: 4,
    minimum_quantity: 100,
    specifications: {
      dimensions: "297 × 210mm folded to DL",
      paper_weight: "170gsm Silk",
      coating: "Satin Aqueous",
    },
  },
  {
    id: "svc-pullup-banner",
    category_id: "cat-banners-posters",
    name: "Premium Pull-Up Banner Stand",
    slug: "premium-pull-up-banner-stand",
    short_description: "850 × 2000mm curl-free greyback media with padded carry bag",
    description: "Exhibition-ready retractable banner stand with weighted aluminium base and high-resolution UV-cured print.",
    cover_image_url: "/images/products/pull-up-banner.svg",
    status: "published",
    is_featured: true,
    display_order: 5,
    minimum_quantity: 1,
    specifications: {
      dimensions: "850 × 2000mm",
      card_weight: "440gsm Curl-Free Greyback",
      print_method: "Large Format UV",
    },
  },
  {
    id: "svc-circle-stickers",
    category_id: "cat-stickers-labels",
    name: "Circle Stickers & Labels",
    slug: "circle-stickers-and-labels",
    short_description: "Waterproof kiss-cut vinyl stickers for jars, cups, and mailers",
    description: "Durable weatherproof vinyl circle stickers available in matte or gloss laminate.",
    cover_image_url: "/images/products/circle-stickers.svg",
    status: "published",
    is_featured: true,
    display_order: 6,
    minimum_quantity: 50,
    specifications: {
      dimensions: "50mm / 75mm / Custom",
      card_weight: "100um Waterproof Vinyl",
      coating: "Matte or Gloss Laminate",
    },
  },
  {
    id: "svc-mailer-box",
    category_id: "cat-packaging",
    name: "Custom Corrugated Mailer Boxes",
    slug: "custom-corrugated-mailer-boxes",
    short_description: "E-flute custom printed shipping & retail subscription boxes",
    description: "Self-locking E-flute corrugated mailer boxes with inside/outside full-colour print.",
    cover_image_url: "/images/products/packaging-box.svg",
    status: "published",
    is_featured: false,
    display_order: 7,
    minimum_quantity: 50,
    specifications: {
      dimensions: "Custom Die-line",
      card_weight: "E-Flute Corrugated Board",
      print_method: "Direct CMYK + Matte Seal",
    },
  },
  {
    id: "svc-promo-pack",
    category_id: "cat-promotional",
    name: "Branded Event Merch Pack",
    slug: "branded-event-merch-pack",
    short_description: "Custom printed tote bags, lanyards, and conference stationery",
    description: "Turnkey corporate merchandise packs screen-printed or digitally transferred with your brand mark.",
    cover_image_url: "/images/products/promo.svg",
    status: "published",
    is_featured: false,
    display_order: 8,
    minimum_quantity: 25,
    specifications: {
      dimensions: "Assorted Merch",
      print_method: "Screen / DTF / Pad Print",
    },
  },
  {
    id: "svc-letterhead",
    category_id: "cat-letterheads",
    name: "Corporate A4 Letterheads",
    slug: "corporate-a4-letterheads",
    short_description: "100gsm & 120gsm laser-guaranteed uncoated bond paper",
    description: "Sharp, smudge-free corporate letterheads compatible with all office laser and inkjet printers.",
    cover_image_url: "/images/products/letterhead.svg",
    status: "published",
    is_featured: false,
    display_order: 9,
    minimum_quantity: 250,
    specifications: {
      dimensions: "210 × 297mm (A4)",
      paper_weight: "120gsm Uncoated Laser Bond",
      print_method: "Offset CMYK",
    },
  },
];

export const SEED_TESTIMONIALS: Testimonial[] = [
  {
    id: "t-1",
    customer_name: "Sarah Mitchell",
    company_name: "Founder, Studio Mitchell Design",
    testimonial_text:
      "The quality absolutely blew us away. The matte finish on our business cards is so premium — every client we hand them to comments on how professional they feel. Reordered 4 times and counting.",
    rating: 5,
    is_published: true,
    display_order: 1,
  },
  {
    id: "t-2",
    customer_name: "James Kowalski",
    company_name: "Freelance Graphic Designer",
    testimonial_text:
      "Ordered 500 business cards on a Tuesday morning and had them on my desk by Thursday. Colours were an exact match to my Illustrator file. The free proof check saved me from a bleed error too. Incredible service.",
    rating: 5,
    is_published: true,
    display_order: 2,
  },
  {
    id: "t-3",
    customer_name: "Rachel Pham",
    company_name: "Owner, Pham Restaurant Group",
    testimonial_text:
      "We print all our restaurant menus, loyalty cards, and event flyers with Idea Print. The consistency across jobs is remarkable. Our brand colours are always spot on and the turnaround is faster than anyone else we've tried.",
    rating: 5,
    is_published: true,
    display_order: 3,
  },
];

interface MockDbState {
  categories: Category[];
  services: Service[];
  testimonials: Testimonial[];
  quotes: QuoteRequest[];
  enquiries: ContactEnquiry[];
  media: MediaAsset[];
}

const SEED_QUOTES: QuoteRequest[] = [
  {
    id: "q-demo-1",
    reference_number: "IP-2026-6FHZB",
    customer_name: "Sarah Mitchell",
    customer_email: "sarah@studiomitchell.com.au",
    customer_phone: "+61 412 345 678",
    company_name: "Studio Mitchell Design",
    service_name_snapshot: "16pt Matte Business Cards",
    quantity: 500,
    material_option: "16pt Matte",
    printing_sides: "double_sided",
    colour_preference: "Full Colour CMYK",
    finishing_options: ["Matte Lamination", "Spot UV Varnish"],
    fulfilment_preference: "Standard Australia-Wide Delivery",
    status: "confirmed",
    order_type: "order",
    payment_method: "bank_transfer",
    payment_reference: "UTR9081726354",
    payment_receipt_filename: "bank-receipt-500cards.pdf",
    payment_amount: 49.99,
    email_verified: true,
    delivery_address: {
      street: "42 Collins Street",
      venue_or_apt: "Suite 8",
      city: "Melbourne",
      state: "VIC",
      postcode: "3000",
    },
    created_at: new Date(Date.now() - 86400000 * 2).toISOString(),
    updated_at: new Date(Date.now() - 86400000).toISOString(),
  },
];

function loadState(): MockDbState {
  if (typeof window !== "undefined") {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore storage errors
    }
  }
  return {
    categories: SEED_CATEGORIES,
    services: SEED_SERVICES,
    testimonials: SEED_TESTIMONIALS,
    quotes: SEED_QUOTES,
    enquiries: [],
    media: [],
  };
}

function saveState(state: MockDbState) {
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }
}

function generateRef(): string {
  const year = new Date().getFullYear();
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 5; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return `IP-${year}-${code}`;
}

export async function handleMockPublicRequest(url: string, method = "GET", body?: any) {
  const [pathPart, queryPart] = url.split("?");
  const params = new URLSearchParams(queryPart || "");
  const state = loadState();

  // Categories list
  if (pathPart === "/public/categories" && method === "GET") {
    const data = state.categories
      .filter((c) => c.is_active)
      .sort((a, b) => a.display_order - b.display_order)
      .map((c) => ({
        ...c,
        services: state.services.filter((s) => s.category_id === c.id && s.status === "published"),
      }));
    return { data: { success: true, message: "OK", data, meta: {} } };
  }

  // Category by slug
  if (pathPart.startsWith("/public/categories/") && method === "GET") {
    const slug = pathPart.replace("/public/categories/", "");
    const cat = state.categories.find((c) => c.slug === slug && c.is_active);
    if (!cat) return { error: { status: 404, data: { message: "Category not found" } } };
    const services = state.services.filter((s) => s.category_id === cat.id && s.status === "published");
    return { data: { success: true, message: "OK", data: { ...cat, services }, meta: {} } };
  }

  // Services list
  if (pathPart === "/public/services" && method === "GET") {
    let items = state.services
      .filter((s) => s.status === "published")
      .map((s) => ({
        ...s,
        category: state.categories.find((c) => c.id === s.category_id),
      }));

    const catSlug = params.get("categorySlug");
    const catId = params.get("categoryId");
    const search = params.get("search")?.toLowerCase();
    const featured = params.get("featured");
    const sortBy = params.get("sortBy") || "display_order";
    const page = Math.max(1, Number(params.get("page") || 1));
    const limit = Math.max(1, Number(params.get("limit") || 12));

    if (catSlug) items = items.filter((s) => s.category?.slug === catSlug);
    if (catId) items = items.filter((s) => s.category_id === catId);
    if (featured === "true") items = items.filter((s) => s.is_featured);
    if (search) {
      items = items.filter(
        (s) =>
          s.name.toLowerCase().includes(search) ||
          (s.short_description || "").toLowerCase().includes(search) ||
          (s.description || "").toLowerCase().includes(search)
      );
    }

    if (sortBy === "name") items.sort((a, b) => a.name.localeCompare(b.name));
    else items.sort((a, b) => a.display_order - b.display_order);

    const total = items.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const paged = items.slice((page - 1) * limit, page * limit);

    return {
      data: {
        success: true,
        message: "OK",
        data: paged,
        meta: { total, page, limit, totalPages },
      },
    };
  }

  // Service by slug
  if (pathPart.startsWith("/public/services/") && method === "GET") {
    const slug = pathPart.replace("/public/services/", "");
    const svc = state.services.find((s) => s.slug === slug && s.status === "published");
    if (!svc) return { error: { status: 404, data: { message: "Service not found" } } };
    const category = state.categories.find((c) => c.id === svc.category_id);
    return { data: { success: true, message: "OK", data: { ...svc, category }, meta: {} } };
  }

  // Public content
  if (pathPart === "/public/content" && method === "GET") {
    return {
      data: {
        success: true,
        message: "OK",
        data: { content: {}, settings: {}, testimonials: state.testimonials },
        meta: {},
      },
    };
  }

  // Mock artwork upload
  if (pathPart === "/public/uploads" && method === "POST") {
    const formData = body as FormData;
    const files = formData ? (formData.getAll("files") as File[]) : [];
    const uploaded = files.map((f) => {
      const assetId = crypto.randomUUID ? crypto.randomUUID() : `asset-${Date.now()}-${Math.random()}`;
      const asset: MediaAsset = {
        id: assetId,
        assetId,
        original_filename: f.name,
        originalFilename: f.name,
        detected_mime_type: f.type || "application/octet-stream",
        file_extension: f.name.includes(".") ? `.${f.name.split(".").pop()}` : ".pdf",
        size_bytes: f.size,
        sizeBytes: f.size,
        created_at: new Date().toISOString(),
      };
      state.media.unshift(asset);
      return asset;
    });
    saveState(state);
    return {
      data: {
        success: true,
        message: "Artwork uploaded and verified successfully (Demo Mode).",
        data: uploaded,
        meta: {},
      },
    };
  }

  // Submit quote request or direct checkout order
  if (pathPart === "/public/quote-requests" && method === "POST") {
    const ref = generateRef();
    const isOrder = body.order_type === "order";
    const quote: QuoteRequest = {
      id: crypto.randomUUID ? crypto.randomUUID() : `quote-${Date.now()}`,
      reference_number: ref,
      customer_name: body.customer_name,
      customer_email: (body.customer_email || "").toLowerCase(),
      customer_phone: body.customer_phone,
      company_name: body.company_name || null,
      service_id: body.service_id || null,
      service_name_snapshot: body.service_name || "Commercial Printing",
      quantity: body.quantity || null,
      width: body.width || null,
      height: body.height || null,
      measurement_unit: body.measurement_unit || "mm",
      material_option: body.material_option || null,
      printing_sides: body.printing_sides || null,
      colour_preference: body.colour_preference || null,
      finishing_options: body.finishing_options || [],
      preferred_completion_date: body.preferred_completion_date || null,
      fulfilment_preference: body.fulfilment_preference || null,
      additional_requirements: body.additional_requirements || null,
      status: isOrder ? "paid" : "new",
      order_type: isOrder ? "order" : "quote",
      delivery_address: body.delivery_address || null,
      payment_method: body.payment_method || null,
      payment_reference: body.payment_reference || null,
      payment_receipt_filename: body.payment_receipt_filename || null,
      payment_amount: body.payment_amount ?? null,
      email_verified: Boolean(body.email_verified),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    state.quotes.unshift(quote);
    saveState(state);
    return {
      data: {
        success: true,
        message: isOrder
          ? `Order ${ref} submitted & payment proof received`
          : `Quote request ${ref} submitted successfully`,
        data: quote,
        meta: {},
      },
    };
  }

  // Passwordless customer lookup by email or phone (/public/my-orders?query=...)
  if (pathPart === "/public/my-orders" && method === "GET") {
    const q = (params.get("query") || "").trim().toLowerCase();
    if (!q) {
      return { data: { success: true, message: "OK", data: [], meta: {} } };
    }
    const cleanQ = q.replace(/\s+/g, "");
    const matches = state.quotes.filter((item) => {
      const emailMatch = (item.customer_email || "").toLowerCase() === q;
      const phoneMatch = (item.customer_phone || "").replace(/\s+/g, "").toLowerCase().includes(cleanQ);
      const refMatch = (item.reference_number || "").toLowerCase() === q;
      return emailMatch || phoneMatch || refMatch;
    });
    return { data: { success: true, message: "OK", data: matches, meta: {} } };
  }

  // Submit contact enquiry
  if (pathPart === "/public/contact-enquiries" && method === "POST") {
    const enquiry: ContactEnquiry = {
      id: crypto.randomUUID ? crypto.randomUUID() : `enq-${Date.now()}`,
      name: body.name,
      email: body.email,
      phone: body.phone || null,
      subject: body.subject,
      message: body.message,
      status: "new",
      created_at: new Date().toISOString(),
    };
    state.enquiries.unshift(enquiry);
    saveState(state);
    return {
      data: {
        success: true,
        message: "Enquiry submitted successfully",
        data: enquiry,
        meta: {},
      },
    };
  }

  return { error: { status: 404, data: { message: `Mock route not found: ${pathPart}` } } };
}
