import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Logo } from "../ui/logo";
import { Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0b0f19] text-white pt-0 pb-12 mt-auto border-t border-slate-800">
      <div className="h-1 w-full bg-gradient-to-r from-[#06c8ff] via-[#ec008c] to-[#ffe600] animate-pulse" />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16"
      >
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10 pb-10 sm:pb-12 border-b border-slate-800/80">
          <div className="col-span-2 space-y-4 sm:pr-4">
            <Logo isDark={true} />
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Premium quality printing for businesses and creatives across USA. Fast turnaround, vivid offset &amp; digital colours, and guaranteed satisfaction — every single time.
            </p>

            <div className="space-y-2 text-xs text-slate-400 pt-2">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#0284c7] shrink-0" />
                <span>(713) 555-0192 (Mon-Fri 8:30am - 5:30pm CST)</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>quotes@ideaprint.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-pink-400 shrink-0" />
                <span>Level 4, 120 Design District, Houston, TX 77001</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Products
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li><Link to="/services?categorySlug=business-cards" className="hover:text-white transition-colors">Business Cards</Link></li>
              <li><Link to="/services?categorySlug=flyers-brochures" className="hover:text-white transition-colors">Flyers &amp; Brochures</Link></li>
              <li><Link to="/services?categorySlug=banners-posters" className="hover:text-white transition-colors">Banners &amp; Posters</Link></li>
              <li><Link to="/services?categorySlug=stickers-labels" className="hover:text-white transition-colors">Stickers &amp; Labels</Link></li>
              <li><Link to="/services?categorySlug=packaging" className="hover:text-white transition-colors">Packaging</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Support
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li><Link to="/file-guidelines" className="hover:text-white transition-colors">File Preparation Guide</Link></li>
              <li><Link to="/upload-artwork" className="hover:text-white transition-colors">Upload Artwork</Link></li>
              <li><Link to="/my-orders" className="hover:text-white transition-colors">My Orders &amp; Tracking</Link></li>
              <li><Link to="/request-a-quote" className="hover:text-white transition-colors">Request a Quote</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li><Link to="/about" className="hover:text-white transition-colors">About Idea Print</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 Idea Print USA. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy-policy" className="hover:text-slate-400">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-slate-400">Terms of Service</Link>
            <Link to="/file-guidelines" className="hover:text-slate-400">Artwork Guidelines</Link>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
