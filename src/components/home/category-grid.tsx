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
      image: "/images/categories/flyers.svg",
    },
    {
      name: "Banners & Posters",
      slug: "banners-posters",
      tag: "LARGE FORMAT",
      badge: "NEW",
      price: "From $19.99",
      bgClass: "bg-[#0d1627]",
      image: "/images/categories/banners.svg",
    },
    {
      name: "Stickers & Labels",
      slug: "stickers-labels",
      tag: "LABELS & MORE",
      price: "From $12.99",
      bgClass: "bg-[#061814]",
      image: "/images/categories/stickers.svg",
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
      image: "/images/categories/promotional.svg",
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
            <div className="flex items-center gap-2 text-xs font-bold text-blue-600 uppercase tracking-widest mb-2">
              <span className="w-4 h-0.5 bg-blue-600 rounded"></span>
              PRODUCT RANGE
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Everything You Need <br />
              <span className="text-blue-600">to Print & Impress</span>
            </h2>
          </div>

          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-bold text-xs transition-all self-start md:self-auto shadow-sm hover:shadow"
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
          <div className="lg:col-span-5 bg-[#0a1124] rounded-2xl p-8 text-white relative overflow-hidden flex flex-col justify-between group border border-slate-800 shadow-xl hover:shadow-2xl transition-all">
            <div className="flex items-center gap-2 z-10">
              <span className="px-3 py-1 rounded-full bg-blue-600 text-[10px] font-black uppercase tracking-wider text-white">
                BESTSELLER
              </span>
            </div>

            <div className="my-8 relative h-48 flex items-center justify-center">
              <div className="w-56 h-36 rounded-xl bg-gradient-to-tr from-blue-900/60 to-cyan-500/20 absolute blur-xl" />
              <div className="relative w-full h-full flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                <OptimizedImage
                  src="/images/categories/business-cards.svg"
                  alt="Business Cards Showcase"
                  width={280}
                  height={180}
                  className="rounded-xl shadow-2xl"
                />
              </div>
            </div>

            <div className="z-10">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                MOST POPULAR
              </div>
              <h3 className="text-2xl font-black tracking-tight text-white mt-1 group-hover:text-cyan-400 transition-colors">
                Business Cards
              </h3>
              <p className="text-xs text-slate-400 mt-2">
                16pt & 18pt luxury card stocks, velvet soft-touch, foil accents, and vivid offset CMYK printing.
              </p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-300">
                  Indicative rate from <strong className="text-white">$14.99</strong>
                </span>
                <Link
                  to="/categories/business-cards"
                  className="inline-flex items-center gap-1 text-xs font-bold text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  Explore Cards →
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {secondaryCategories.map((cat, idx) => (
              <Link
                key={idx}
                to={`/categories/${cat.slug}`}
                className={`${cat.bgClass} rounded-2xl p-5 text-white flex flex-col justify-between group border border-slate-800/80 hover:border-slate-600 shadow-md hover:shadow-xl transition-all relative overflow-hidden`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">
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

                <div className="my-3 flex items-center justify-center h-20">
                  <div className="relative w-28 h-18 group-hover:scale-105 transition-transform duration-300">
                    <OptimizedImage
                      src={cat.image}
                      alt={cat.name}
                      width={120}
                      height={80}
                      className="rounded-lg object-contain mx-auto"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <h4 className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">
                    {cat.name}
                  </h4>
                  <div className="flex items-center justify-between mt-2 text-[11px] text-slate-400">
                    <span>{cat.price}</span>
                    <span className="text-blue-400 group-hover:translate-x-1 transition-transform">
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
