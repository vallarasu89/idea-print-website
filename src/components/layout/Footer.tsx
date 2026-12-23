import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Brand & Address Panel (Warm Stone) */}
        <div className="lg:col-span-4 bg-[#efe7e2] text-ink-900 px-8 sm:px-12 py-14 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <Link to="/" className="inline-block bg-white rounded-xl px-3 py-2 shadow-xs">
              <img
                src="/images/idea-print-logo.avif"
                alt="Idea Print"
                className="h-9 w-auto object-contain"
              />
            </Link>

            <div className="space-y-1.5 text-sm text-ink-700 leading-relaxed">
              <p className="font-display font-bold text-base text-ink-900">IDEA PRINT</p>
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-accent-500 shrink-0 mt-1" />
                <span>
                  2617 S Main St
                  <br />
                  Stafford, TX 77477
                  <br />
                  United States
                </span>
              </p>
            </div>

            <div className="space-y-1.5 text-sm text-ink-900 pt-2">
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-600 shrink-0" />
                <span>
                  Call:{' '}
                  <a href="tel:+12812361368" className="font-semibold hover:text-brand-600">
                    +1 (281) 236-1368
                  </a>
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-600 shrink-0" />
                <span>
                  Email:{' '}
                  <a
                    href="mailto:ideaprinthouston@gmail.com"
                    className="font-semibold hover:text-brand-600"
                  >
                    ideaprinthouston@gmail.com
                  </a>
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Right Navigation Panel (Soft Sky Blue #1A97CB tint) */}
        <div className="lg:col-span-8 bg-[#cdecf8] text-ink-900 px-8 sm:px-14 py-14">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 max-w-4xl">
            {/* Shop */}
            <div>
              <h3 className="font-display font-bold text-base text-ink-900 mb-4">Shop</h3>
              <ul className="space-y-2.5 text-sm text-ink-700">
                {[
                  { label: 'Promotional materials', to: '/products?category=promotional-products' },
                  { label: 'Banners', to: '/products?category=banners-large-format' },
                  { label: 'Standee', to: '/products?category=trade-show-displays' },
                  { label: 'Signage', to: '/products?category=sign-boards' },
                  { label: 'Road sign', to: '/products?category=sign-boards' },
                  { label: 'Floor stickers', to: '/products?category=stickers-labels' },
                  { label: 'Business Cards', to: '/products?category=business-cards' },
                ].map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="hover:text-brand-700 hover:underline transition">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Our office */}
            <div>
              <h3 className="font-display font-bold text-base text-ink-900 mb-4">Our office</h3>
              <ul className="space-y-2.5 text-sm text-ink-700">
                {[
                  { label: 'About Us', to: '/about' },
                  { label: 'Custom Printing', to: '/custom-printing' },
                  { label: 'Services', to: '/services' },
                  { label: 'Track Order', to: '/track-order' },
                  { label: 'Contact Us', to: '/contact' },
                ].map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="hover:text-brand-700 hover:underline transition">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Terms & Conditions */}
            <div>
              <h3 className="font-display font-bold text-base text-ink-900 mb-4">
                Terms &amp; Conditions
              </h3>
              <ul className="space-y-2.5 text-sm text-ink-700">
                <li>
                  <Link to="/services" className="hover:text-brand-700 hover:underline transition">
                    Store Policy
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-brand-700 hover:underline transition">
                    Shipping &amp; Returns
                  </Link>
                </li>
                <li>
                  <Link to="/checkout" className="hover:text-brand-700 hover:underline transition">
                    Payment Methods
                  </Link>
                </li>
                <li>
                  <a
                    href="http://localhost:5174"
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-brand-700 hover:underline transition"
                  >
                    Admin Console ↗
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="bg-ink-900 text-gray-400 text-xs py-4 px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© {new Date().getFullYear()} Idea Print Houston. All rights reserved.</p>
          <p>2617 S Main St, Stafford, TX 77477 • Print your imagination</p>
        </div>
      </div>
    </footer>
  );
};
