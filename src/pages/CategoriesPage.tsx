import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { apiRequest } from '../lib/api';
import type { Category } from '../types';

export const CategoriesPage: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    apiRequest<Category[]>('/categories').then(setCategories).catch(() => {});
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">
            All Print Solutions
          </span>
          <h1 className="font-display font-bold text-4xl text-ink-900 mt-2">
            Explore All {categories.length} Printing Categories
          </h1>
          <p className="text-ink-500 mt-2">
            Select a category to browse standard & custom-configurable commercial print products.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/products?category=${cat.slug}`}
              className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition flex flex-col"
            >
              <div className="aspect-[16/9] bg-gray-100 overflow-hidden">
                <img
                  src={cat.imageUrl}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-between">
                  <h2 className="font-display font-bold text-lg text-ink-900 group-hover:text-brand-600 transition">
                    {cat.name}
                  </h2>
                  <span className="text-xs font-mono bg-gray-100 px-2 py-0.5 rounded text-ink-600">
                    {cat.productCount || 1}+
                  </span>
                </div>
                <p className="text-sm text-ink-500 mt-2 flex-1">{cat.description}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600">
                  Explore Category <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
