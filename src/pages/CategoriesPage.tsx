import { Link } from "react-router-dom";
import { Breadcrumbs } from "@/components/layout/breadcrumb";
import { OptimizedImage } from "@/components/ui/optimized-image";
import { PageMeta } from "@/components/seo/PageMeta";
import { useGetPublicCategoriesQuery } from "@/store/api/public-api";

export default function CategoriesPage() {
  const { data: categories = [], isLoading } = useGetPublicCategoriesQuery();

  return (
    <div className="bg-slate-50 min-h-screen py-8">
      <PageMeta
        title="Print Service Categories | Idea Print USA"
        description="Browse our specialized commercial print departments: business cards, flyers, banners, stickers, packaging, letterheads, and promotional merch."
        canonicalPath="/categories"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Print Categories" }]} />

        <div className="my-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Print Service Categories
          </h1>
          <p className="text-sm text-slate-500 mt-2 max-w-2xl mx-auto leading-relaxed">
            Browse through our specialized print departments. We offer commercial offset printing, high-speed digital short runs, wide-format displays, custom packaging, and branded merchandise.
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-64 bg-white rounded-2xl animate-pulse border border-slate-200" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/categories/${cat.slug}`}
                className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group overflow-hidden"
              >
                <div>
                  <div className="relative h-52 w-full bg-slate-900 overflow-hidden">
                    <OptimizedImage
                      src={cat.image_url || "/images/categories/business-cards.svg"}
                      alt={cat.name}
                      width={400}
                      height={260}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="p-6 pb-0">
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#0284c7] transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                      {cat.short_description || cat.description}
                    </p>
                  </div>
                </div>

                <div className="mx-6 mb-6 mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#0284c7]">
                  <span>Browse Products ({cat.services?.length || 0})</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
