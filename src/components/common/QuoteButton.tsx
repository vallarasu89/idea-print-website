import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

export interface QuoteButtonProps {
  to?: string;
  label?: string;
  className?: string;
  iconClassName?: string;
}

export const QuoteButton: React.FC<QuoteButtonProps> = ({
  to = '/request-a-quote',
  label = 'Quote',
  className = '',
  iconClassName = 'w-3.5 h-3.5 text-white',
}) => {
  return (
    <Link
      to={to}
      className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#0284c7] hover:bg-[#0369a1] text-white text-xs font-bold transition-colors shadow-sm ${className}`}
    >
      <Sparkles className={iconClassName} />
      {label}
    </Link>
  );
};
