import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Heart, Eye, Star, SlidersHorizontal } from 'lucide-react';
import type { Product } from '../../types';
import type { RootState } from '../../store';
import { toggleWishlist } from '../../store/authSlice';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const dispatch = useDispatch();
  const wishlistIds = useSelector((s: RootState) => s.auth.wishlistIds);
  const isWishlisted = wishlistIds.includes(product.id);

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group bg-white border border-gray-200 rounded-xl overflow-hidden flex flex-col hover:shadow-lg hover:border-gray-300 transition-all"
    >
      <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
        <Link to={`/products/${product.slug}`}>
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-1.5">
          {product.isBestSeller && (
            <span className="px-2.5 py-1 rounded-md bg-ink-900/90 text-white text-[11px] font-semibold tracking-wide">
              Best Seller
            </span>
          )}
          {product.isCustomizable && (
            <span className="px-2.5 py-1 rounded-md bg-white/95 text-brand-600 text-[11px] font-semibold border border-gray-200">
              Custom Size
            </span>
          )}
        </div>

        {/* Hover Actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => dispatch(toggleWishlist(product.id))}
            className={`p-2 rounded-full shadow-sm border transition ${isWishlisted
              ? 'bg-accent-500 text-white border-accent-500'
              : 'bg-white/95 text-ink-700 border-gray-200 hover:text-accent-500'
              }`}
            aria-label="Toggle Wishlist"
          >
            <Heart className="w-4 h-4" fill={isWishlisted ? 'currentColor' : 'none'} />
          </button>
          {onQuickView && (
            <button
              type="button"
              onClick={() => onQuickView(product)}
              className="p-2 rounded-full bg-white/95 text-ink-700 border border-gray-200 shadow-sm hover:text-brand-600 transition opacity-0 group-hover:opacity-100"
              aria-label="Quick View"
            >
              <Eye className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between text-xs text-ink-500 mb-1.5">
          <span className="font-medium uppercase tracking-wider">{product.categoryName}</span>
          <span className="flex items-center gap-1 font-medium text-ink-700">
            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            {product.rating.toFixed(1)} ({product.reviewCount})
          </span>
        </div>

        <Link to={`/products/${product.slug}`} className="group-hover:text-brand-600 transition">
          <h3 className="font-display font-bold text-base text-ink-900 line-clamp-1">
            {product.name}
          </h3>
        </Link>

        <p className="text-sm text-ink-500 mt-1.5 line-clamp-2 flex-1">{product.shortDesc}</p>

        <div className="pt-4 mt-4 border-t border-gray-100 flex items-center justify-between gap-2">
          <div>
            <span className="text-[11px] text-ink-500 block">Starting at</span>
            <span className="font-display font-bold text-lg text-ink-900">
              ${product.basePrice.toFixed(2)}
            </span>
          </div>
          <Link
            to={`/products/${product.slug}`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-brand-600 text-white text-xs font-semibold hover:bg-brand-700 transition"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Configure
          </Link>
        </div>
      </div>
    </motion.div>
  );
};
