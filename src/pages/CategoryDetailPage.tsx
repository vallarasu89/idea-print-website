import { Link, useParams } from "react-router-dom";
import { Sparkles, Star } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumb";
import { OptimizedImage } from "@/components/ui/optimized-image";
import { PageMeta } from "@/components/seo/PageMeta";
import { useGetCategoryBySlugQuery } from "@/store/api/public-api";
import NotFoundPage from "./NotFoundPage";

const FALLBACK_CATEGORIES: Record<
  string,
  { name: string; slug: string; description: string; services: any[] }
> = {
  "business-cards": {
    name: "Business Cards",
    slug: "business-cards",
    description:
      "16pt & 18pt luxury card stocks, velvet soft-touch, foil accents, and vivid offset CMYK printing.",
    services: [
      {
        id: "bc-1",
        name: "Luxury Gold Foil Business Cards",
        slug: "luxury-gold-foil-business-cards",
        short_description: "18pt matte velvet · Raised gold foil · Custom cut",
        cover_image_url: "/images/business-cards.jpg",
        indicative_price_text: "$24.99",
        rating_count: "2.4k",
        is_bestseller: true,
      },
      {
        id: "bc-2",
        name: "Matte Velvet Soft-Touch Cards",
        slug: "matte-velvet-soft-touch-cards",
        short_description: "16pt silk lamination · Smooth tactile finish · CMYK",
        cover_image_url: "/images/business-cards.jpg",
        indicative_price_text: "$14.99",
        rating_count: "1.9k",
        is_bestseller: true,
      },
      {
        id: "bc-3",
        name: "Spot UV Gloss Business Cards",
        slug: "spot-uv-gloss-business-cards",
        short_description: "18pt matte stock · High-gloss raised UV highlights",
        cover_image_url: "/images/business-cards.jpg",
        indicative_price_text: "$21.99",
        rating_count: "1.3k",
      },
      {
        id: "bc-4",
        name: "Square & Rounded Corner Cards",
        slug: "square-rounded-corner-cards",
        short_description: "16pt premium stock · Die-cut corners · Double-sided",
        cover_image_url: "/images/business-cards.jpg",
        indicative_price_text: "$18.99",
        rating_count: "870",
      },
    ],
  },
  "flyers-brochures": {
    name: "Flyers & Brochures",
    slug: "flyers-brochures",
    description:
      "Crisp glossy and matte marketing flyers, tri-fold brochures, and promotional handouts.",
    services: [
      {
        id: "fb-1",
        name: "A5 Full Colour Flyers",
        slug: "a5-full-colour-flyers",
        short_description: "100lb gloss · Double-sided print · Vivid CMYK",
        cover_image_url: "/images/flyers-brochures.jpg",
        indicative_price_text: "$18.99",
        rating_count: "1.2k",
        is_bestseller: true,
      },
      {
        id: "fb-2",
        name: "Tri-Fold Marketing Brochures",
        slug: "tri-fold-marketing-brochures",
        short_description: "100lb gloss text · Scored & folded · High-res CMYK",
        cover_image_url: "/images/flyers-brochures.jpg",
        indicative_price_text: "$34.99",
        rating_count: "970",
        is_bestseller: true,
      },
    ],
  },
  "banners-posters": {
    name: "Banners & Posters",
    slug: "banners-posters",
    description:
      "Large-format vinyl banners, event posters, and weather-resistant outdoor signage.",
    services: [
      {
        id: "bp-1",
        name: "Vinyl Outdoor Banners",
        slug: "vinyl-outdoor-banners",
        short_description: "13oz heavy-duty vinyl · Hemmed & grommets · UV ink",
        cover_image_url: "/images/banners-posters.jpg",
        indicative_price_text: "$29.99",
        rating_count: "890",
        is_bestseller: true,
      },
      {
        id: "bp-2",
        name: "Large Format Event Posters",
        slug: "large-format-event-posters",
        short_description: "10pt satin poster stock · Edge-to-edge vivid color",
        cover_image_url: "/images/banners-posters.jpg",
        indicative_price_text: "$14.99",
        rating_count: "1.1k",
      },
    ],
  },
  "stickers-labels": {
    name: "Stickers & Labels",
    slug: "stickers-labels",
    description:
      "Custom die-cut vinyl stickers, waterproof roll labels, and product seals.",
    services: [
      {
        id: "sl-1",
        name: "Custom Die-Cut Stickers",
        slug: "custom-die-cut-stickers",
        short_description: "Waterproof vinyl · Matte or gloss laminate · Any shape",
        cover_image_url: "/images/stickers-labels.jpg",
        indicative_price_text: "$12.99",
        rating_count: "1.8k",
        is_bestseller: true,
      },
      {
        id: "sl-2",
        name: "Roll Labels & Product Seals",
        slug: "roll-labels-product-seals",
        short_description: "BOPP waterproof · Permanent adhesive · Custom roll size",
        cover_image_url: "/images/stickers-labels.jpg",
        indicative_price_text: "$16.99",
        rating_count: "760",
      },
    ],
  },
  packaging: {
    name: "Packaging",
    slug: "packaging",
    description:
      "Custom printed mailer boxes, retail cartons, and branded product packaging.",
    services: [
      {
        id: "pk-1",
        name: "Custom Printed Mailer Boxes",
        slug: "custom-printed-mailer-boxes",
        short_description: "E-flute corrugated · Full inside/outside CMYK print",
        cover_image_url: "/images/categories/packaging.svg",
        indicative_price_text: "$49.99",
        rating_count: "640",
        is_bestseller: true,
      },
    ],
  },
  promotional: {
    name: "Promotional",
    slug: "promotional",
    description:
      "Branded tumblers, tote bags, notebooks, and corporate giveaway merchandise.",
    services: [
      {
        id: "pr-1",
        name: "Branded Tumblers & Merch",
        slug: "branded-tumblers-merch",
        short_description: "Laser engraved or UV printed · Matte black finish",
        cover_image_url: "/images/promotional.jpg",
        indicative_price_text: "$19.99",
        rating_count: "530",
        is_bestseller: true,
      },
    ],
  },
  letterheads: {
    name: "Letterheads",
    slug: "letterheads",
    description:
      "Corporate letterheads, matching envelopes, and crisp office stationery.",
    services: [
      {
        id: "lh-1",
        name: "Corporate Letterheads",
        slug: "corporate-letterheads",
        short_description: "70lb uncoated linen · Crisp offset print · Matching env",
        cover_image_url: "/images/categories/letterheads.svg",
        indicative_price_text: "$22.99",
        rating_count: "410",
      },
    ],
  },
};

export default function CategoryDetailPage() {
  const { slug = "" } = useParams<{ slug: string }>();
  const { data: apiCategory, isLoading } = useGetCategoryBySlugQuery(slug, {
    skip: !slug,
  });
  const category = apiCategory || FALLBACK_CATEGORIES[slug];

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 animate-pulse space-y-6">
        <div className="h-6 w-48 bg-slate-200 rounded" />
        <div className="h-40 bg-slate-200 rounded-3xl" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-64 bg-slate-200 rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  if (!category) {
    return <NotFoundPage />;
  }

  const services = category.services || [];

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <PageMeta
        title={category.meta_title || `${category.name} | Idea Print Australia`}
        description={
          category.meta_description ||
          category.short_description ||
          `Explore ${category.name} printing services at Idea Print Australia.`
        }
        canonicalPath={`/categories/${category.slug}`}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Categories", href: "/categories" },
            { label: category.name },
          ]}
        />

        <div className="my-8 rounded-3xl bg-gradient-to-r from-[#0b101d] to-[#121c38] text-white p-8 sm:p-12 relative overflow-hidden shadow-xl border border-slate-800">
          <div className="max-w-2xl relative z-10">
            <span className="px-3 py-1 rounded-full bg-blue-500/20 text-cyan-400 text-xs font-bold uppercase tracking-wider">
              PRINT CATEGORY
            </span>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight mt-3">
              {category.name}
            </h1>
            <p className="text-sm text-slate-300 mt-2 leading-relaxed">
              {category.description || category.short_description}
            </p>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-xl font-bold text-slate-900 mb-6">
            Available {category.name} ({services.length})
          </h2>

          {services.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 text-slate-500 text-sm">
              No published services currently in this category.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((svc: any) => (
                <div
                  key={svc.id}
                  className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group"
                >
                  <div className="relative bg-slate-100 p-6 flex items-center justify-center h-48">
                    <OptimizedImage
                      src={svc.cover_image_url || "/images/products/matte-cards.svg"}
                      alt={svc.name}
                      width={160}
                      height={120}
                      className="object-contain group-hover:scale-105 transition-transform"
                    />
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-[#0284c7] transition-colors">
                        {svc.name}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                        {svc.short_description || "Custom finishes, stocks, and formats available."}
                      </p>
                      <div className="flex items-center gap-1 text-amber-400 mt-2">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star key={s} className="w-3 h-3 fill-current" />
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 mt-4 border-t border-slate-100 flex items-center gap-2">
                      <Link
                        to={`/services/${svc.slug}`}
                        className="flex-1 py-2 text-center text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
                      >
                        Specs
                      </Link>
                      <Link
                        to={`/request-a-quote?serviceId=${svc.id}`}
                        className="flex-1 py-2 text-center text-xs font-bold text-white bg-[#0284c7] hover:bg-[#0369a1] rounded-xl transition-colors flex items-center justify-center gap-1 shadow-sm"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                        Quote
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
