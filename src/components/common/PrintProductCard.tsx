import React from 'react';
import { Link } from 'react-router-dom';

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
    <Link
      to={detailsTo}
      className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-[#0284c7] transition-all duration-300 flex flex-col group cursor-pointer"
    >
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
        </div>

        {/* Price & Actions */}
        <div className="mt-4 pt-3 border-t border-slate-100">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-slate-500">Sample rate:</span>
            <span className="text-sm font-extrabold text-slate-900">{price}</span>
          </div>

          <span className="w-full py-2.5 inline-flex items-center justify-center gap-1.5 px-4 rounded-xl bg-[#0284c7] group-hover:bg-[#0369a1] text-white text-xs font-bold transition-colors shadow-sm">
            View Details &amp; Quote
          </span>
        </div>
      </div>
    </Link>
  );
};
