import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SlidersHorizontal, ArrowRight } from 'lucide-react';
import { apiRequest } from '../lib/api';
import type { Product } from '../types';

export const CustomPrintingPage: React.FC = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    apiRequest<Product[]>('/products').then(setProducts).catch(() => {});
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="bg-ink-900 text-white rounded-2xl p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-accent-500">
              <SlidersHorizontal className="w-4 h-4" /> Step-by-Step Print Configurator
            </span>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl">
              Start Your Custom Printing Order
            </h1>
            <p className="text-gray-300 text-sm sm:text-base">
              Choose your base commercial print product below to launch the 10-step configurator:
              custom dimensions, substrate material, finishing, live backend pricing, and artwork
              upload.
            </p>
          </div>
          <div className="bg-white/10 border border-white/15 rounded-xl p-5 text-xs space-y-2 shrink-0">
            <p className="font-bold text-white uppercase tracking-wider">Configurator Flow</p>
            <p className="text-gray-300">1. Select Product → 2. Dimensions → 3. Material</p>
            <p className="text-gray-300">4. Finishing → 5. Quantity → 6. Turnaround</p>
            <p className="text-gray-300">7. Upload Artwork → 8. Live Price → 9. Cart</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => navigate(`/products/${p.slug}`)}
              className="group text-left bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg hover:border-brand-600 transition flex flex-col"
            >
              <div className="aspect-[16/10] bg-gray-100 overflow-hidden">
                <img
                  src={p.images[0]}
                  alt={p.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <span className="text-[11px] font-bold uppercase text-brand-600">
                  {p.categoryName}
                </span>
                <h2 className="font-display font-bold text-base text-ink-900 mt-1">{p.name}</h2>
                <p className="text-xs text-ink-500 mt-1.5 line-clamp-2 flex-1">{p.shortDesc}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600">
                  Configure Dimensions & Price <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
