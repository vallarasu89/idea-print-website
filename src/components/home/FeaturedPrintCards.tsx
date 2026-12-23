import React from 'react';
import { PrintProductCard, type PrintProductCardProps } from '../common/PrintProductCard';

const FEATURED_PRINT_CARDS: PrintProductCardProps[] = [
  {
    title: 'A5 Full Colour Flyers',
    specs: '100lb gloss · Double-sided print · Vivid CMYK',
    image: '/images/flyers-brochures.jpg',
    price: '$18.99',
    ratingCount: '1.2k',
    badge: '🔥 BESTSELLER',
    detailsTo: '/services/a5-full-colour-flyers',
  },
  {
    title: 'Luxury Gold Foil Business Cards',
    specs: '18pt matte velvet · Raised gold foil · Custom cut',
    image: '/images/business-cards.jpg',
    price: '$24.99',
    ratingCount: '2.4k',
    badge: '🔥 BESTSELLER',
    detailsTo: '/services/luxury-gold-foil-business-cards',
  },
  {
    title: 'Vinyl Outdoor Banners',
    specs: '13oz heavy-duty vinyl · Hemmed & grommets · UV ink',
    image: '/images/banners-posters.jpg',
    price: '$29.99',
    ratingCount: '890',
    badge: '🔥 POPULAR',
    detailsTo: '/services/vinyl-outdoor-banners',
  },
  {
    title: 'Custom Die-Cut Stickers',
    specs: 'Waterproof vinyl · Matte or gloss laminate · Any shape',
    image: '/images/stickers-labels.jpg',
    price: '$12.99',
    ratingCount: '1.8k',
    badge: '🔥 BESTSELLER',
    detailsTo: '/services/custom-die-cut-stickers',
  },
  {
    title: 'Custom Printed Mailer Boxes',
    specs: 'E-flute corrugated · Full inside/outside CMYK print',
    image: '/images/categories/packaging.svg',
    price: '$49.99',
    ratingCount: '640',
    detailsTo: '/services/custom-printed-mailer-boxes',
  },
  {
    title: 'Branded Tumblers & Merch',
    specs: 'Laser engraved or UV printed · Matte black finish',
    image: '/images/promotional.jpg',
    price: '$19.99',
    ratingCount: '530',
    detailsTo: '/services/branded-tumblers-merch',
  },
  {
    title: 'Corporate Letterheads',
    specs: '70lb uncoated linen · Crisp offset print · Matching env',
    image: '/images/categories/letterheads.svg',
    price: '$22.99',
    ratingCount: '410',
    detailsTo: '/services/corporate-letterheads',
  },
  {
    title: 'Tri-Fold Marketing Brochures',
    specs: '100lb gloss text · Scored & folded · High-res CMYK',
    image: '/images/flyers-brochures.jpg',
    price: '$34.99',
    ratingCount: '970',
    badge: '🔥 BESTSELLER',
    detailsTo: '/services/tri-fold-marketing-brochures',
  },
  {
    title: 'Roll Labels & Product Seals',
    specs: 'BOPP waterproof · Permanent adhesive · Custom roll size',
    image: '/images/stickers-labels.jpg',
    price: '$16.99',
    ratingCount: '760',
    detailsTo: '/services/roll-labels-product-seals',
  },
  {
    title: 'Large Format Event Posters',
    specs: '10pt satin poster stock · Edge-to-edge vivid color',
    image: '/images/banners-posters.jpg',
    price: '$14.99',
    ratingCount: '1.1k',
    detailsTo: '/services/large-format-event-posters',
  },
];

export const FeaturedPrintCards: React.FC = () => {
  return (
    <section className="py-16 bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#0097b2]">
            Popular Print Products
          </span>
          <h2 className="font-display font-extrabold text-3xl text-slate-900 mt-1">
            Ready-to-Print Bestsellers
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURED_PRINT_CARDS.map((card, idx) => (
            <PrintProductCard key={idx} {...card} />
          ))}
        </div>
      </div>
    </section>
  );
};
