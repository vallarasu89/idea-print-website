import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useGetPublicServicesQuery } from "@/store/api/public-api";
import { PrintProductCard } from "@/components/common/PrintProductCard";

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

export function FeaturedServices() {
  const { data, isLoading } = useGetPublicServicesQuery({ isFeatured: true, limit: 8 });
  const services = data?.items || [];

  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#0284c7] uppercase tracking-widest mb-2">
              <span className="w-4 h-0.5 bg-[#0284c7] rounded"></span>
              TRENDING NOW
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Our Most Loved Products
            </h2>
          </div>

          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0284c7] hover:underline"
          >
            Browse All 10+ Services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white rounded-2xl p-4 border border-slate-200 animate-pulse h-80" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.slice(0, 8).map((service, idx) => {
              const badges = [
                "🔥 BESTSELLER",
                "POPULAR",
                "NEW",
                "TOP RATED",
              ];

              return (
                <PrintProductCard
                  key={service.id}
                  title={service.name}
                  specs={service.short_description || "Custom specifications & finishing available"}
                  image={getServiceImage(service.slug)}
                  price={service.indicative_price_text || "$18.99"}
                  ratingCount="1.2k"
                  badge={badges[idx % badges.length]}
                  detailsTo={`/services/${service.slug}`}
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
