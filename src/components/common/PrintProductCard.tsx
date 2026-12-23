import React from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { QuoteButton } from './QuoteButton';

export interface PrintProductCardProps {
  title: string;
  specs: string;
  image: string;
  price: string;
  ratingCount: string;
  badge?: string;
  detailsTo?: string;
  quoteTo?: string;
}

export const PrintProductCard: React.FC<PrintProductCardProps> = ({
  title,
  specs,
  image,
  price,
  ratingCount,
  badge,
  detailsTo = '/products',
  quoteTo = '/request-a-quote',
}) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group">
      {/* Image Header */}
      <div className="relative h-48 bg-slate-900 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {badge && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#f59e0b] text-slate-950 text-[11px] font-extrabold uppercase tracking-wider shadow-md">
            {badge}
          </span>
        )}
      </div>

      {/* Card Body */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-display font-bold text-base text-slate-900 leading-snug line-clamp-1">
            {title}
          </h3>
          <p className="text-xs text-slate-500 mt-1 line-clamp-1">{specs}</p>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mt-2.5">
            <div className="flex items-center gap-0.5 text-[#0284c7]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
            <span className="text-xs font-medium text-slate-500">({ratingCount})</span>
          </div>
        </div>

        {/* Price & Actions */}
        <div className="mt-4 pt-3 border-t border-slate-100">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-slate-500">Sample rate:</span>
            <span className="text-sm font-extrabold text-slate-900">{price}</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <Link
              to={detailsTo}
              className="inline-flex items-center justify-center py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors"
            >
              Details
            </Link>
            <QuoteButton to={quoteTo} label="Quote" />
          </div>
        </div>
      </div>
    </div>
  );
};
