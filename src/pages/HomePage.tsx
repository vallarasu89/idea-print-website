import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  SlidersHorizontal,
  UploadCloud,
  CreditCard,
  PackageCheck,
  Layers,
  Star,
} from 'lucide-react';
import { apiRequest } from '../lib/api';
import {
  INITIAL_BEST_SELLERS,
  INITIAL_CATEGORIES,
  INITIAL_TESTIMONIALS,
} from '../lib/initialCatalog';
import type { Product } from '../types';
import { ProductCard } from '../components/common/ProductCard';

export const HomePage: React.FC = () => {
  const [bestSellers, setBestSellers] = useState<Product[]>(INITIAL_BEST_SELLERS);

  useEffect(() => {
    apiRequest<Product[]>('/products?bestSeller=true&limit=4')
      .then((d) => d.length > 0 && setBestSellers(d))
      .catch(() => {});
  }, []);

  return (
    <div className="bg-white">
      {/* CLEAN MODERN HERO BANNER */}
      <section className="relative bg-ink-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/hero-press.jpg"
            alt="Idea Print commercial printing press"
            className="w-full h-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/30" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-2xl space-y-6"
          >
            <span className="inline-block px-3 py-1 rounded-full bg-brand-600/20 border border-brand-500/40 text-xs font-bold tracking-wider uppercase text-brand-100">
              Idea Print Houston • Print Your Imagination
            </span>

            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.06]">
              Bring Your Ideas to Life with Premium Printing.
            </h1>

            <p className="text-base sm:text-lg text-gray-200 leading-relaxed">
              Custom Banners, Standees, Signage, Road Signs, Floor Stickers, Business Cards &amp;
              Promotional Materials — printed with precision and delivered fast.
            </p>

            <div className="flex flex-wrap gap-3.5 pt-2">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-brand-600 text-white font-semibold text-sm hover:bg-brand-700 transition shadow-lg"
              >
                Explore Products <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/custom-printing"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-ink-900 font-semibold text-sm hover:bg-gray-100 transition"
              >
                <SlidersHorizontal className="w-4 h-4 text-brand-600" />
                Start Custom Order
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 7 CORE PRINTING CATEGORY CARDS */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">
                Shop By Category
              </span>
              <h2 className="font-display font-extrabold text-3xl text-ink-900 mt-1">
                Our Printing Solutions
              </h2>
            </div>
            <Link
              to="/categories"
              className="text-sm font-semibold text-brand-600 hover:underline inline-flex items-center gap-1"
            >
              View All Categories <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {INITIAL_CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                to={`/products?category=${cat.slug}`}
                className="group rounded-2xl overflow-hidden border border-gray-200 bg-white hover:shadow-lg hover:border-brand-600/40 transition flex flex-col"
              >
                <div className="aspect-[16/10] bg-gray-100 overflow-hidden">
                  <img
                    src={cat.imageUrl}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-display font-bold text-base text-ink-900 group-hover:text-brand-600 transition">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-ink-500 mt-1.5 line-clamp-2 flex-1">
                    {cat.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-600">
                    Explore <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* BEST SELLING PRODUCTS */}
      <section className="py-16 bg-[#f8f9fb] border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand-600">
                Popular Picks
              </span>
              <h2 className="font-display font-extrabold text-3xl text-ink-900 mt-1">
                Best Selling Products
              </h2>
            </div>
            <Link
              to="/products"
              className="text-sm font-semibold text-brand-600 hover:underline inline-flex items-center gap-1"
            >
              Browse All Products <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* SIMPLE 4-STEP ORDERING */}
      <section className="py-16 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-ink-900">
              Simple Online Print Ordering
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { step: '01', title: 'Choose Product & Size', icon: Layers },
              { step: '02', title: 'Upload Your Artwork', icon: UploadCloud },
              { step: '03', title: 'Complete Checkout', icon: CreditCard },
              { step: '04', title: 'Fast Print & Delivery', icon: PackageCheck },
            ].map((s) => (
              <div
                key={s.step}
                className="bg-[#f8f9fb] border border-gray-200 rounded-2xl p-6 text-center flex flex-col items-center"
              >
                <span className="font-mono text-xs font-bold text-brand-600 bg-brand-50 px-2.5 py-1 rounded-full">
                  STEP {s.step}
                </span>
                <s.icon className="w-7 h-7 text-ink-900 my-4" />
                <h3 className="font-display font-bold text-sm text-ink-900">{s.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLEAN TESTIMONIALS */}
      <section className="py-16 bg-[#f8f9fb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-ink-900 text-center mb-10">
            Trusted by Local Businesses
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INITIAL_TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-white border border-gray-200 rounded-2xl p-6 space-y-3">
                <div className="flex gap-1">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-500 fill-amber-500" />
                  ))}
                </div>
                <p className="text-sm text-ink-700">"{t.quote}"</p>
                <p className="text-xs font-semibold text-ink-900 pt-2 border-t border-gray-100">
                  {t.name} • <span className="text-ink-500 font-normal">{t.company}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
