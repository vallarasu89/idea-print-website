import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { OptimizedImage } from "@/components/ui/optimized-image";

export function CategoryGrid() {
  const secondaryCategories = [
    {
      name: "Flyers & Brochures",
      slug: "flyers-brochures",
      tag: "PRINT MARKETING",
      price: "From $29.99",
      bgClass: "bg-[#0b1426]",
      image: "/images/flyers-brochures.jpg",
    },
    {
      name: "Banners & Posters",
      slug: "banners-posters",
      tag: "LARGE FORMAT",
      badge: "NEW",
      price: "From $19.99",
      bgClass: "bg-[#0d1627]",
      image: "/images/banners-posters.jpg",
    },
    {
      name: "Stickers & Labels",
      slug: "stickers-labels",
      tag: "LABELS & MORE",
      price: "From $12.99",
      bgClass: "bg-[#061814]",
      image: "/images/stickers-labels.jpg",
    },
    {
      name: "Packaging",
      slug: "packaging",
      tag: "CUSTOM PACKAGING",
      price: "From $49.99",
      bgClass: "bg-[#161205]",
      image: "/images/categories/packaging.svg",
    },
    {
      name: "Promotional",
      slug: "promotional",
      tag: "BRANDED MERCH",
      badge: "SALE",
      price: "From $9.99",
      bgClass: "bg-[#180512]",
      image: "/images/promotional.jpg",
    },
    {
      name: "Letterheads",
      slug: "letterheads",
      tag: "OFFICE ESSENTIALS",
      price: "From $22.99",
      bgClass: "bg-[#0a1120]",
      image: "/images/categories/letterheads.svg",
    },
  ];

  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#0284c7] uppercase tracking-widest mb-2">
              <span className="w-4 h-0.5 bg-[#0284c7] rounded"></span>
              PRODUCT RANGE
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Everything You Need <br />
              <span className="text-[#0284c7]">to Print &amp; Impress</span>
            </h2>
          </div>

          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#0284c7] text-[#0284c7] hover:bg-[#0284c7] hover:text-white font-bold text-xs transition-all self-start md:self-auto shadow-sm hover:shadow"
          >
            View All Categories →
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6"
        >
          <div className="lg:col-span-5 bg-[#0a1124] rounded-2xl p-8 text-white relative overflow-hidden flex flex-col justify-between group border border-slate-800 shadow-xl hover:shadow-2xl transition-all min-h-[380px]">
            <OptimizedImage
              src="/images/business-cards.jpg"
              alt="Business Cards Showcase"
              width={600}
              height={420}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/30" />

            <div className="flex items-center gap-2 relative z-10">
              <span className="px-3 py-1 rounded-full bg-[#0284c7] text-[10px] font-black uppercase tracking-wider text-white">
                BESTSELLER
              </span>
            </div>

            <div className="relative z-10 mt-auto pt-28">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                MOST POPULAR
              </div>
              <h3 className="text-2xl font-black tracking-tight text-white mt-1 group-hover:text-cyan-400 transition-colors">
                Business Cards
              </h3>
              <p className="text-xs text-slate-300 mt-2">
                16pt &amp; 18pt luxury card stocks, velvet soft-touch, foil accents, and vivid offset CMYK printing.
              </p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-300">
                  Indicative rate from <strong className="text-white">$14.99</strong>
                </span>
                <Link
                  to="/categories/business-cards"
                  className="text-xs font-bold text-cyan-400 hover:text-cyan-300 inline-flex items-center gap-1"
                >
                  Explore Cards →
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
            {secondaryCategories.map((cat, idx) => (
              <Link
                key={idx}
                to={`/categories/${cat.slug}`}
                className={`${cat.bgClass} rounded-2xl p-4 sm:p-5 text-white flex flex-col justify-between group border border-slate-800/80 hover:border-slate-600 shadow-md hover:shadow-xl transition-all relative overflow-hidden min-h-[165px] sm:min-h-[210px]`}
              >
                <OptimizedImage
                  src={cat.image}
                  alt={cat.name}
                  width={400}
                  height={260}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/35" />

                <div className="flex items-center justify-between mb-4 relative z-10">
                  <span className="text-[9px] font-bold text-slate-200 uppercase tracking-wider">
                    {cat.tag}
                  </span>
                  {cat.badge && (
                    <span
                      className={`text-[9px] font-black px-2 py-0.5 rounded-full text-white ${
                        cat.badge === "NEW" ? "bg-cyan-500" : "bg-pink-600"
                      }`}
                    >
                      {cat.badge}
                    </span>
                  )}
                </div>

                <div className="pt-2 relative z-10 mt-auto">
                  <h4 className="text-sm font-bold text-white group-hover:text-sky-400 transition-colors">
                    {cat.name}
                  </h4>
                  <div className="flex items-center justify-between mt-2 text-[11px] text-slate-400">
                    <span>{cat.price}</span>
                    <span className="text-sky-400 group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
