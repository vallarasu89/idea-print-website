import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, Menu, X, FileUp, Sparkles, ChevronDown, UserCircle, PackageSearch } from "lucide-react";
import { Logo } from "../ui/logo";
import { useGetPublicCategoriesQuery } from "@/store/api/public-api";

const ADMIN_URL = import.meta.env.VITE_ADMIN_URL || "http://localhost:5174";

export function Navbar() {

  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const { data: categories = [] } = useGetPublicCategoriesQuery();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/services?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          <Logo />

          <form
            onSubmit={handleSearchSubmit}
            className="hidden lg:flex items-center flex-1 max-w-sm relative mx-2"
          >
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search print products & services..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all text-slate-800 placeholder:text-slate-400"
            />
          </form>

          <div className="hidden sm:flex items-center gap-3">
            <Link
              to="/my-orders"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors"
            >
              <PackageSearch className="w-3.5 h-3.5 text-blue-600" />
              My Orders
            </Link>

            <Link
              to="/upload-artwork"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors"
            >
              <FileUp className="w-3.5 h-3.5 text-blue-600" />
              Upload Artwork
            </Link>

            <Link
              to="/request-a-quote"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-full shadow-md hover:shadow-lg transition-all glow-blue"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              Request a Quote
            </Link>

            <a
              href={`${ADMIN_URL}/login`}
              target="_blank"
              rel="noreferrer"
              title="Admin Portal"
              className="p-2 text-slate-500 hover:text-slate-900 rounded-full hover:bg-slate-100 transition-colors"
            >
              <UserCircle className="w-5 h-5" />
            </a>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="sm:hidden p-2 text-slate-700 hover:text-slate-900 rounded-lg hover:bg-slate-100"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <nav className="hidden lg:flex items-center gap-1 pb-3 text-xs font-medium text-slate-700 border-t border-slate-100 pt-2 overflow-x-auto">
          <Link
            to="/services"
            className="px-3 py-1.5 rounded-md hover:text-blue-600 hover:bg-blue-50 font-semibold text-blue-600 transition-colors"
          >
            All Services
          </Link>

          {categories.slice(0, 6).map((cat) => (
            <div
              key={cat.id}
              className="relative"
              onMouseEnter={() => setActiveDropdown(cat.id)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                to={`/categories/${cat.slug}`}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md hover:text-blue-600 hover:bg-slate-50 transition-colors whitespace-nowrap"
              >
                {cat.name}
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </Link>

              {activeDropdown === cat.id && cat.services && cat.services.length > 0 && (
                <div className="absolute top-full left-0 w-64 bg-white shadow-xl rounded-xl border border-slate-100 py-2 z-50">
                  <div className="px-3 py-1 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    {cat.name}
                  </div>
                  {cat.services.map((svc: any) => (
                    <Link
                      key={svc.id}
                      to={`/services/${svc.slug}`}
                      className="block px-3 py-1.5 text-xs text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                    >
                      {svc.name}
                    </Link>
                  ))}
                  <div className="border-t border-slate-100 mt-1 pt-1">
                    <Link
                      to={`/categories/${cat.slug}`}
                      className="block px-3 py-1.5 text-xs font-semibold text-blue-600 hover:underline"
                    >
                      View all in {cat.name} →
                    </Link>
                  </div>
                </div>
              )}
            </div>
          ))}

          <Link
            to="/file-guidelines"
            className="px-3 py-1.5 rounded-md hover:text-blue-600 hover:bg-slate-50 transition-colors whitespace-nowrap"
          >
            File Guidelines
          </Link>

          <Link
            to="/about"
            className="px-3 py-1.5 rounded-md hover:text-blue-600 hover:bg-slate-50 transition-colors whitespace-nowrap"
          >
            About Us
          </Link>

          <Link
            to="/contact"
            className="px-3 py-1.5 rounded-md hover:text-blue-600 hover:bg-slate-50 transition-colors whitespace-nowrap ml-auto"
          >
            Contact
          </Link>
        </nav>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-4">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </form>

          <div className="grid grid-cols-2 gap-2 pt-2">
            <Link
              to="/request-a-quote"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-bold text-white bg-blue-600 rounded-lg text-center shadow"
            >
              Request Quote
            </Link>
            <Link
              to="/my-orders"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-slate-700 bg-slate-100 rounded-lg text-center"
            >
              My Orders
            </Link>
          </div>

          <div className="border-t border-slate-100 pt-3 space-y-1">
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2 pb-1">
              Printing Categories
            </div>
            <Link
              to="/services"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-2 py-2 text-sm font-semibold text-blue-600 hover:bg-slate-50 rounded-lg"
            >
              All Printing Services
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/categories/${cat.slug}`}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-2 py-2 text-sm text-slate-700 hover:bg-slate-50 rounded-lg"
              >
                {cat.name}
              </Link>
            ))}
          </div>

          <div className="border-t border-slate-100 pt-3 space-y-1 text-sm text-slate-600">
            <Link
              to="/file-guidelines"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-2 py-1.5 hover:text-blue-600"
            >
              File Preparation Guidelines
            </Link>
            <Link
              to="/about"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-2 py-1.5 hover:text-blue-600"
            >
              About Idea Print
            </Link>
            <Link
              to="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-2 py-1.5 hover:text-blue-600"
            >
              Contact Us
            </Link>
            <a
              href={`${ADMIN_URL}/login`}
              target="_blank"
              rel="noreferrer"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-2 py-1.5 text-slate-500 font-medium"
            >
              Admin Dashboard Login →
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
