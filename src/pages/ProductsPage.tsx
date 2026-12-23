import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { apiRequest } from '../lib/api';
import type { Category, Product } from '../types';
import type { RootState } from '../store';
import { ProductCard } from '../components/common/ProductCard';

export const ProductsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const wishlistIds = useSelector((s: RootState) => s.auth.wishlistIds);

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [maxPrice, setMaxPrice] = useState<number>(500);

  const activeCategory = searchParams.get('category') || 'all';
  const searchTerm = searchParams.get('search') || '';
  const sort = searchParams.get('sort') || 'featured';
  const onlyWishlist = searchParams.get('wishlist') === 'true';

  useEffect(() => {
    apiRequest<Category[]>('/categories').then(setCategories).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const qs = new URLSearchParams();
    if (activeCategory !== 'all') qs.set('category', activeCategory);
    if (searchTerm) qs.set('search', searchTerm);
    if (sort) qs.set('sort', sort);

    apiRequest<Product[]>(`/products?${qs.toString()}`)
      .then((data) => {
        setProducts(data);
      })
      .finally(() => setLoading(false));
  }, [activeCategory, searchTerm, sort]);

  const filtered = products.filter((p) => {
    if (onlyWishlist && !wishlistIds.includes(p.id)) return false;
    if (p.basePrice > maxPrice) return false;
    return true;
  });

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display font-bold text-3xl text-ink-900">
              {onlyWishlist ? 'Saved Print Wishlist' : 'Commercial Print Catalog'}
            </h1>
            <p className="text-sm text-ink-500 mt-1">
              Showing {filtered.length} configurable printing products
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => {
                  const next = new URLSearchParams(searchParams);
                  if (e.target.value) next.set('search', e.target.value);
                  else next.delete('search');
                  setSearchParams(next);
                }}
                placeholder="Filter by keyword or SKU..."
                className="pl-9 pr-4 py-2 text-sm bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-brand-600"
              />
            </div>

            <select
              value={sort}
              onChange={(e) => {
                const next = new URLSearchParams(searchParams);
                next.set('sort', e.target.value);
                setSearchParams(next);
              }}
              className="px-3 py-2 text-sm bg-white border border-gray-200 rounded-lg focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:col-span-3 space-y-6">
            <div className="bg-white border border-gray-200 rounded-xl p-5 space-y-4">
              <div className="flex items-center gap-2 font-display font-bold text-sm text-ink-900">
                <SlidersHorizontal className="w-4 h-4 text-brand-600" />
                Categories
              </div>
              <div className="space-y-1 max-h-80 overflow-y-auto pr-1">
                <button
                  type="button"
                  onClick={() => {
                    const next = new URLSearchParams(searchParams);
                    next.delete('category');
                    setSearchParams(next);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition ${
                    activeCategory === 'all'
                      ? 'bg-brand-600 text-white'
                      : 'text-ink-700 hover:bg-gray-100'
                  }`}
                >
                  All Categories
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      const next = new URLSearchParams(searchParams);
                      next.set('category', cat.slug);
                      setSearchParams(next);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition flex justify-between ${
                      activeCategory === cat.slug
                        ? 'bg-brand-600 text-white'
                        : 'text-ink-700 hover:bg-gray-100'
                    }`}
                  >
                    <span className="truncate">{cat.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between text-sm font-semibold text-ink-900">
                <span>Max Starting Price</span>
                <span className="font-mono text-brand-600">${maxPrice}</span>
              </div>
              <input
                type="range"
                min={20}
                max={500}
                step={10}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-brand-600"
              />
            </div>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <div key={n} className="h-80 bg-white border border-gray-200 rounded-xl animate-pulse" />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="bg-white border border-gray-200 rounded-xl p-12 text-center">
                <p className="font-display font-bold text-lg text-ink-900">No matching print products</p>
                <p className="text-sm text-ink-500 mt-1">
                  Try clearing your category or price filters.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickView={setQuickViewProduct}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl grid md:grid-cols-2">
            <img
              src={quickViewProduct.images[0]}
              alt={quickViewProduct.name}
              className="w-full h-64 md:h-full object-cover"
            />
            <div className="p-6 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex justify-between items-start">
                  <span className="text-xs font-bold uppercase text-brand-600">
                    {quickViewProduct.categoryName}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuickViewProduct(null)}
                    className="p-1 rounded-lg hover:bg-gray-100"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <h2 className="font-display font-bold text-xl text-ink-900 mt-1">
                  {quickViewProduct.name}
                </h2>
                <p className="text-sm text-ink-500 mt-2">{quickViewProduct.description}</p>
              </div>
              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <span className="text-xs text-ink-500 block">Starting at</span>
                  <span className="font-display font-bold text-2xl text-ink-900">
                    ${quickViewProduct.basePrice.toFixed(2)}
                  </span>
                </div>
                <Link
                  to={`/products/${quickViewProduct.slug}`}
                  className="px-5 py-2.5 bg-brand-600 text-white text-sm font-semibold rounded-lg hover:bg-brand-700"
                >
                  Configure & Order
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
