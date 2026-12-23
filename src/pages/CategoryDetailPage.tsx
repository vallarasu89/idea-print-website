import { Link, useParams } from "react-router-dom";
import { Sparkles, Star } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumb";
import { OptimizedImage } from "@/components/ui/optimized-image";
import { PageMeta } from "@/components/seo/PageMeta";
import { useGetCategoryBySlugQuery } from "@/store/api/public-api";
import NotFoundPage from "./NotFoundPage";

export default function CategoryDetailPage() {
  const { slug = "" } = useParams<{ slug: string }>();
  const { data: category, isLoading, isError } = useGetCategoryBySlugQuery(slug, {
    skip: !slug,
  });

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

  if (isError || !category) {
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
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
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
                        className="flex-1 py-2 text-center text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors flex items-center justify-center gap-1 shadow-sm"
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
