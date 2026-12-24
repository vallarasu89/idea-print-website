import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, Filter } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumb";
import { PageMeta } from "@/components/seo/PageMeta";
import { PrintProductCard } from "@/components/common/PrintProductCard";
import { useGetPublicServicesQuery, useGetPublicCategoriesQuery } from "@/store/api/public-api";

const getServiceImage = (slug: string) => {
  if (slug.includes("card")) return "/images/business-cards.jpg";
  if (slug.includes("flyer") || slug.includes("brochure")) return "/images/flyers-brochures.jpg";
  if (slug.includes("banner") || slug.includes("poster")) return "/images/banners-posters.jpg";
  if (slug.includes("sticker") || slug.includes("label")) return "/images/stickers-labels.jpg";
  if (slug.includes("packaging") || slug.includes("box")) return "/images/categories/packaging.svg";
  if (slug.includes("tumbler") || slug.includes("merch") || slug.includes("promo")) return "/images/promotional.jpg";
  if (slug.includes("letterhead")) return "/images/categories/letterheads.svg";
  return "/images/business-cards.jpg";
};

const FALLBACK_CATEGORIES = [
  { id: "c1", name: "Business Cards", slug: "business-cards" },
  { id: "c2", name: "Flyers & Brochures", slug: "flyers-brochures" },
  { id: "c3", name: "Banners & Posters", slug: "banners-posters" },
  { id: "c4", name: "Stickers & Labels", slug: "stickers-labels" },
  { id: "c5", name: "Packaging", slug: "packaging" },
  { id: "c6", name: "Promotional", slug: "promotional" },
  { id: "c7", name: "Letterheads", slug: "letterheads" },
];

const FALLBACK_SERVICES = [
  {
    id: "s1",
    name: "Luxury Gold Foil Business Cards",
    slug: "luxury-gold-foil-business-cards",
    categorySlug: "business-cards",
    short_description: "18pt matte velvet · Raised gold foil · Custom cut",
    cover_image_url: "/images/business-cards.jpg",
    indicative_price_text: "$24.99",
    rating_count: "2.4k",
    is_bestseller: true,
  },
  {
    id: "s2",
    name: "A5 Full Colour Flyers",
    slug: "a5-full-colour-flyers",
    categorySlug: "flyers-brochures",
    short_description: "100lb gloss · Double-sided print · Vivid CMYK",
    cover_image_url: "/images/flyers-brochures.jpg",
    indicative_price_text: "$18.99",
    rating_count: "1.2k",
    is_bestseller: true,
  },
  {
    id: "s3",
    name: "Vinyl Outdoor Banners",
    slug: "vinyl-outdoor-banners",
    categorySlug: "banners-posters",
    short_description: "13oz heavy-duty vinyl · Hemmed & grommets · UV ink",
    cover_image_url: "/images/banners-posters.jpg",
    indicative_price_text: "$29.99",
    rating_count: "890",
    is_bestseller: true,
  },
  {
    id: "s4",
    name: "Custom Die-Cut Stickers",
    slug: "custom-die-cut-stickers",
    categorySlug: "stickers-labels",
    short_description: "Waterproof vinyl · Matte or gloss laminate · Any shape",
    cover_image_url: "/images/stickers-labels.jpg",
    indicative_price_text: "$12.99",
    rating_count: "1.8k",
    is_bestseller: true,
  },
  {
    id: "s5",
    name: "Custom Printed Mailer Boxes",
    slug: "custom-printed-mailer-boxes",
    categorySlug: "packaging",
    short_description: "E-flute corrugated · Full inside/outside CMYK print",
    cover_image_url: "/images/categories/packaging.svg",
    indicative_price_text: "$49.99",
    rating_count: "640",
    is_bestseller: true,
  },
  {
    id: "s6",
    name: "Branded Tumblers & Merch",
    slug: "branded-tumblers-merch",
    categorySlug: "promotional",
    short_description: "Laser engraved or UV printed · Matte black finish",
    cover_image_url: "/images/promotional.jpg",
    indicative_price_text: "$19.99",
    rating_count: "530",
  },
  {
    id: "s7",
    name: "Corporate Letterheads",
    slug: "corporate-letterheads",
    categorySlug: "letterheads",
    short_description: "70lb uncoated linen · Crisp offset print · Matching env",
    cover_image_url: "/images/categories/letterheads.svg",
    indicative_price_text: "$22.99",
    rating_count: "410",
  },
  {
    id: "s8",
    name: "Tri-Fold Marketing Brochures",
    slug: "tri-fold-marketing-brochures",
    categorySlug: "flyers-brochures",
    short_description: "100lb gloss text · Scored & folded · High-res CMYK",
    cover_image_url: "/images/flyers-brochures.jpg",
    indicative_price_text: "$34.99",
    rating_count: "970",
    is_bestseller: true,
  },
  {
    id: "s9",
    name: "Roll Labels & Product Seals",
    slug: "roll-labels-product-seals",
    categorySlug: "stickers-labels",
    short_description: "BOPP waterproof · Permanent adhesive · Custom roll size",
    cover_image_url: "/images/stickers-labels.jpg",
    indicative_price_text: "$16.99",
    rating_count: "760",
  },
  {
    id: "s10",
    name: "Large Format Event Posters",
    slug: "large-format-event-posters",
    categorySlug: "banners-posters",
    short_description: "10pt satin poster stock · Edge-to-edge vivid color",
    cover_image_url: "/images/banners-posters.jpg",
    indicative_price_text: "$14.99",
    rating_count: "1.1k",
  },
];

export default function ServicesPage() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get("categorySlug") || "";
  const initialSearch = searchParams.get("search") || "";

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [search, setSearch] = useState<string>(initialSearch);
  const [sortBy, setSortBy] = useState<string>("display_order");
  const [page, setPage] = useState<number>(1);

  useEffect(() => {
    setSelectedCategory(searchParams.get("categorySlug") || "");
    setSearch(searchParams.get("search") || "");
    setPage(1);
  }, [searchParams]);

  const { data: apiCategories = [] } = useGetPublicCategoriesQuery();
  const categories = apiCategories.length > 0 ? apiCategories : FALLBACK_CATEGORIES;

  const { data: servicesData, isLoading } = useGetPublicServicesQuery({
    categorySlug: selectedCategory || undefined,
    search: search || undefined,
    sortBy,
    page,
    limit: 12,
  });

  const services = useMemo(() => {
    if (servicesData?.items && servicesData.items.length > 0) {
      return servicesData.items;
    }
    let filtered = [...FALLBACK_SERVICES];
    if (selectedCategory) {
      filtered = filtered.filter((s) => s.categorySlug === selectedCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      filtered = filtered.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.short_description.toLowerCase().includes(q)
      );
    }
    if (sortBy === "name") {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }
    return filtered;
  }, [servicesData, selectedCategory, search, sortBy]);
  const totalPages = servicesData?.totalPages || 1;

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <PageMeta
        title="Printing Services Catalogue | Idea Print USA"
        description="Explore our comprehensive range of commercial, corporate, and creative print products. Select any service to customize options and request a quote."
        canonicalPath="/services"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Printing Services Catalogue" }]} />

        <div className="my-6 text-center">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Printing Services Catalogue
          </h1>
          <p className="text-sm text-slate-500 mt-2 max-w-2xl mx-auto leading-relaxed">
            Explore our comprehensive range of commercial, corporate, and creative print products. Select any service to customize options, review artwork requirements, and request a personalized quote.
          </p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by product name, finish, or paper type..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0284c7] focus:bg-white"
            />
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto justify-end">
            <span className="text-xs text-slate-500 whitespace-nowrap">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0284c7]"
            >
              <option value="display_order">Recommended / Popular</option>
              <option value="name">Name (A-Z)</option>
              <option value="created_at">Newly Added</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6">
          <button
            onClick={() => {
              setSelectedCategory("");
              setPage(1);
            }}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
              selectedCategory === ""
                ? "bg-[#0284c7] text-white shadow"
                : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
            }`}
          >
            All Services ({servicesData?.total || 0})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.slug);
                setPage(1);
              }}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all whitespace-nowrap ${
                selectedCategory === cat.slug
                  ? "bg-[#0284c7] text-white shadow"
                  : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="h-96 bg-white rounded-2xl animate-pulse border border-slate-200" />
            ))}
          </div>
        ) : services.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-200 p-8">
            <Filter className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-800">No printing services found</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1 mb-6">
              We couldn&apos;t find any services matching your current filters. Try searching for &quot;business cards&quot;, &quot;flyers&quot;, or reset your filters.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("");
                setSearch("");
                setPage(1);
              }}
              className="px-5 py-2 text-xs font-bold text-[#0284c7] bg-blue-50 rounded-full hover:bg-blue-100 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {services.map((service: any) => (
              <PrintProductCard
                key={service.id}
                title={service.name}
                specs={service.short_description || service.description || "Premium print finish with customized stock and specifications."}
                image={getServiceImage(service.slug)}
                price={service.indicative_price_text || "From $18.99"}
                ratingCount={service.rating_count || "1.2k"}
                badge={service.is_bestseller || service.is_featured ? "🔥 BESTSELLER" : undefined}
                detailsTo={`/services/${service.slug}`}
                quoteTo={`/request-a-quote?serviceId=${service.id}`}
              />
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="mt-12 flex items-center justify-center gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-4 py-2 rounded-xl text-xs font-bold border border-slate-200 bg-white disabled:opacity-50 text-slate-700"
            >
              Previous
            </button>
            <span className="text-xs font-semibold text-slate-500 px-3">
              Page {page} of {totalPages}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-4 py-2 rounded-xl text-xs font-bold border border-slate-200 bg-white disabled:opacity-50 text-slate-700"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
