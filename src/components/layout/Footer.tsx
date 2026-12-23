import { Link } from "react-router-dom";
import { Logo } from "../ui/logo";
import { Phone, Mail, MapPin } from "lucide-react";

const ADMIN_URL = import.meta.env.VITE_ADMIN_URL || "http://localhost:5174";

export function Footer() {
  return (
    <footer className="bg-[#0b0f19] text-white pt-0 pb-12 mt-auto border-t border-slate-800">
      <div className="cmyk-bar" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          <div className="lg:col-span-2 space-y-4 pr-4">
            <Logo isDark={true} />
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Premium quality printing for businesses and creatives across Australia. Fast turnaround, vivid offset & digital colours, and guaranteed satisfaction — every single time.
            </p>

            <div className="space-y-2 text-xs text-slate-400 pt-2">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <span>1300 000 892 (Mon-Fri 8:30am - 5:30pm AEST)</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>quotes@ideaprint.com.au</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-pink-400 shrink-0" />
                <span>Level 4, 120 Design District, Sydney NSW 2000</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-4">
              Products
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link to="/services?categorySlug=business-cards" className="hover:text-blue-400 transition-colors">
                  Business Cards
                </Link>
              </li>
              <li>
                <Link to="/services?categorySlug=flyers-brochures" className="hover:text-blue-400 transition-colors">
                  Flyers & Brochures
                </Link>
              </li>
              <li>
                <Link to="/services?categorySlug=banners-posters" className="hover:text-blue-400 transition-colors">
                  Banners & Posters
                </Link>
              </li>
              <li>
                <Link to="/services?categorySlug=stickers-labels" className="hover:text-blue-400 transition-colors">
                  Stickers & Labels
                </Link>
              </li>
              <li>
                <Link to="/services?categorySlug=packaging" className="hover:text-blue-400 transition-colors">
                  Packaging
                </Link>
              </li>
              <li>
                <Link to="/services?categorySlug=letterheads" className="hover:text-blue-400 transition-colors">
                  Letterheads
                </Link>
              </li>
              <li>
                <Link to="/services?categorySlug=promotional" className="hover:text-blue-400 transition-colors">
                  Promotional Merch
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-4">
              Support
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link to="/file-guidelines" className="hover:text-blue-400 transition-colors">
                  File Preparation Guide
                </Link>
              </li>
              <li>
                <Link to="/upload-artwork" className="hover:text-blue-400 transition-colors">
                  Upload Artwork
                </Link>
              </li>
              <li>
                <Link to="/my-orders" className="hover:text-blue-400 transition-colors">
                  My Orders & Tracking
                </Link>
              </li>
              <li>
                <Link to="/checkout" className="hover:text-blue-400 transition-colors">
                  Order & Pay Online
                </Link>
              </li>
              <li>
                <Link to="/request-a-quote" className="hover:text-blue-400 transition-colors">
                  Request a Quote
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-blue-400 transition-colors">
                  Contact Customer Care
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-blue-400 transition-colors">
                  Eco & FSC Printing
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link to="/about" className="hover:text-blue-400 transition-colors">
                  About Idea Print
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-blue-400 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-blue-400 transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <a
                  href={`${ADMIN_URL}/login`}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-amber-400 transition-colors font-medium"
                >
                  Staff / Admin Login
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 Idea Print Australia. All rights reserved. ABN 12 345 678 901.</p>
          <div className="flex gap-6">
            <Link to="/privacy-policy" className="hover:text-slate-400">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-slate-400">Terms of Service</Link>
            <Link to="/file-guidelines" className="hover:text-slate-400">Artwork Guidelines</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
