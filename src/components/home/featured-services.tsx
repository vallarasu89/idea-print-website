import { Link } from "react-router-dom";
import { Star, Sparkles } from "lucide-react";
import { OptimizedImage } from "@/components/ui/optimized-image";
import { useGetPublicServicesQuery } from "@/store/api/public-api";

export function FeaturedServices() {
  const { data, isLoading } = useGetPublicServicesQuery({
    isFeatured: true,
    limit: 5,
  });

  const services = data?.items || [];

  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#0284c7] uppercase tracking-widest mb-2">
              <span className="w-4 h-0.5 bg-[#0284c7] rounded"></span>
              TOP SELLERS
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Our Most <span className="text-[#0284c7]">Loved Products</span>
            </h2>
          </div>

          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#0284c7] text-[#0284c7] hover:bg-[#0284c7] hover:text-white font-bold text-xs transition-all self-start md:self-auto shadow-sm hover:shadow"
          >
            Explore All Services →
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-80 bg-white rounded-2xl animate-pulse border border-slate-200" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
            {services.map((service, idx) => {
              const badges = [
                { text: "🔥 BESTSELLER", color: "bg-pink-600" },
                { text: "POPULAR", color: "bg-[#0284c7]" },
                { text: "NEW", color: "bg-cyan-600" },
                { text: "HOT", color: "bg-amber-600" },
                { text: "FEATURED", color: "bg-indigo-600" },
              ];
              const badge = badges[idx % badges.length];

              return (
                <div
                  key={service.id}
                  className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group"
                >
                  <div className="relative bg-slate-100 p-6 flex items-center justify-center h-48 overflow-hidden">
                    <span
                      className={`absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full text-[9px] font-black tracking-wider text-white shadow-sm ${badge.color}`}
                    >
                      {badge.text}
                    </span>

                    <div className="relative w-36 h-28 group-hover:scale-105 transition-transform duration-500">
                      <OptimizedImage
                        src={service.cover_image_url || "/images/products/matte-cards.svg"}
                        alt={service.name}
                        width={180}
                        height={140}
                        className="rounded-lg object-contain mx-auto"
                      />
                    </div>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 line-clamp-1 group-hover:text-[#0284c7] transition-colors">
                        {service.name}
                      </h3>
                      <p className="text-[11px] text-slate-500 line-clamp-1 mt-1">
                        {service.short_description || "Custom specifications & finishing available"}
                      </p>

                      <div className="flex items-center gap-1.5 mt-2.5">
                        <div className="flex text-amber-400">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star key={s} className="w-3 h-3 fill-current" />
                          ))}
                        </div>
                        <span className="text-[10px] text-slate-400 font-medium">(1.2k)</span>
                      </div>
                    </div>

                    <div className="pt-4 mt-4 border-t border-slate-100 flex flex-col gap-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[11px] text-slate-400">Sample rate:</span>
                        <span className="font-bold text-slate-900">$18.99</span>
                      </div>

                      <div className="grid grid-cols-2 gap-1.5 pt-1">
                        <Link
                          to={`/services/${service.slug}`}
                          className="px-2.5 py-1.5 text-center text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                        >
                          Details
                        </Link>
                        <Link
                          to={`/request-a-quote?serviceId=${service.id}`}
                          className="px-2.5 py-1.5 text-center text-xs font-bold text-white bg-[#0284c7] hover:bg-[#0369a1] rounded-lg transition-colors flex items-center justify-center gap-1"
                        >
                          <Sparkles className="w-3 h-3" />
                          Quote
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
