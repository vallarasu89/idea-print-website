import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, Sparkles, Filter, Star } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumb";
import { OptimizedImage } from "@/components/ui/optimized-image";
import { PageMeta } from "@/components/seo/PageMeta";
import { useGetPublicServicesQuery, useGetPublicCategoriesQuery } from "@/store/api/public-api";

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

  const { data: categories = [] } = useGetPublicCategoriesQuery();

  const { data: servicesData, isLoading } = useGetPublicServicesQuery({
    categorySlug: selectedCategory || undefined,
    search: search || undefined,
    sortBy,
    page,
    limit: 12,
  });

  const services = servicesData?.items || [];
  const totalPages = servicesData?.totalPages || 1;

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <PageMeta
        title="Printing Services Catalogue | Idea Print Australia"
        description="Explore our comprehensive range of commercial, corporate, and creative print products. Select any service to customize options and request a quote."
        canonicalPath="/services"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Printing Services Catalogue" }]} />

        <div className="my-6">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Printing Services Catalogue
          </h1>
          <p className="text-sm text-slate-500 mt-2 max-w-2xl leading-relaxed">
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
              className="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white"
            />
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto justify-end">
            <span className="text-xs text-slate-500 whitespace-nowrap">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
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
                ? "bg-blue-600 text-white shadow"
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
                  ? "bg-blue-600 text-white shadow"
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
              className="px-5 py-2 text-xs font-bold text-blue-600 bg-blue-50 rounded-full hover:bg-blue-100 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group"
              >
                <div className="relative bg-slate-100 p-6 flex items-center justify-center h-52 overflow-hidden">
                  <div className="relative w-40 h-32 group-hover:scale-105 transition-transform duration-500">
                    <OptimizedImage
                      src={service.cover_image_url || "/images/products/matte-cards.svg"}
                      alt={service.name}
                      width={180}
                      height={140}
                      className="rounded-lg object-contain mx-auto"
                    />
                  </div>
                  {service.is_featured && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wider text-white bg-blue-600 shadow-sm">
                      Featured
                    </span>
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">
                      {service.category?.name || "Print Service"}
                    </div>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors mt-0.5">
                      {service.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                      {service.short_description || service.description || "Premium print finish with customized stock and specifications."}
                    </p>

                    <div className="flex items-center gap-1.5 mt-3">
                      <div className="flex text-amber-400">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star key={s} className="w-3 h-3 fill-current" />
                        ))}
                      </div>
                      <span className="text-[10px] text-slate-400 font-medium">4.9 (1.2k)</span>
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-100 flex items-center gap-2">
                    <Link
                      to={`/services/${service.slug}`}
                      className="flex-1 py-2 text-center text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
                    >
                      View Specs
                    </Link>
                    <Link
                      to={`/request-a-quote?serviceId=${service.id}`}
                      className="flex-1 py-2 text-center text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors flex items-center justify-center gap-1 shadow-sm"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                      Get Quote
                    </Link>
                  </div>
                </div>
              </div>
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
