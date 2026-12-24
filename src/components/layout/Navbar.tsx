import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Search,
  Menu,
  X,
  FileUp,
  ChevronDown,
  PackageSearch,
  ArrowRight,
  Layers,
} from "lucide-react";
import { Logo } from "../ui/logo";
import { useGetPublicCategoriesQuery } from "@/store/api/public-api";

export function Navbar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isTransparent = pathname === "/" && !scrolled;

  const { data: categories = [] } = useGetPublicCategoriesQuery();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/services?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsMobileMenuOpen(false);
    }
  };

  const navLinkClass = (active: boolean) =>
    `px-3 py-2 rounded-lg text-[13.5px] font-medium transition-colors whitespace-nowrap ${
      active
        ? "text-[#0284c7] bg-sky-50/80 font-semibold"
        : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/70"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-[0_1px_12px_-2px_rgba(15,23,42,0.06)] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-6">
          {/* Brand Logo */}
          <div className="flex-shrink-0">
            <Logo />
          </div>

          {/* Single-row Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            <Link to="/services" className={navLinkClass(pathname === "/services")}>
              All Services
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setCategoriesOpen(true)}
              onMouseLeave={() => setCategoriesOpen(false)}
            >
              <Link
                to="/categories"
                className={`inline-flex items-center gap-1.5 ${navLinkClass(
                  pathname.startsWith("/categories")
                )}`}
              >
                Categories
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    categoriesOpen ? "rotate-180 text-[#0284c7]" : "text-slate-400"
                  }`}
                />
              </Link>

              {categoriesOpen && categories.length > 0 && (
                <div className="absolute top-full left-0 pt-2.5 w-[580px] z-50">
                  <div className="bg-[#0a0f1f] text-white rounded-2xl shadow-2xl shadow-slate-950/50 border border-slate-800 overflow-hidden">
                    <div className="px-4 py-3 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
                      <span className="text-[11px] font-bold text-sky-400 uppercase tracking-wider flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-sky-400" />
                        Print Categories
                      </span>
                      <span className="text-[11px] text-slate-400">
                        {categories.length} collections
                      </span>
                    </div>

                    <div className="p-3 grid grid-cols-2 gap-2">
                      {categories.map((cat) => (
                        <Link
                          key={cat.id}
                          to={`/categories/${cat.slug}`}
                          onClick={() => setCategoriesOpen(false)}
                          className="group flex items-center gap-3 p-2.5 rounded-xl bg-slate-900/50 hover:bg-[#0284c7]/20 border border-slate-800/80 hover:border-[#0284c7] transition-all"
                        >
                          <div className="w-11 h-11 rounded-lg bg-slate-950 border border-slate-800 overflow-hidden flex-shrink-0 flex items-center justify-center p-1 group-hover:border-[#0284c7] transition-colors">
                            {cat.image_url ? (
                              <img
                                src={cat.image_url}
                                alt={cat.name}
                                className="w-full h-full object-contain"
                                loading="lazy"
                              />
                            ) : (
                              <Layers className="w-5 h-5 text-sky-400" />
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="text-[13px] font-semibold text-white group-hover:text-sky-300 truncate transition-colors">
                              {cat.name}
                            </div>
                            {cat.short_description && (
                              <div className="text-[11px] text-slate-400 truncate">
                                {cat.short_description}
                              </div>
                            )}
                          </div>
                        </Link>
                      ))}
                    </div>

                    <div className="px-4 py-2.5 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[11px] text-slate-500">
                        Need custom specs or bulk pricing?
                      </span>
                      <Link
                        to="/categories"
                        onClick={() => setCategoriesOpen(false)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0284c7] hover:text-[#0369a1]"
                      >
                        View all categories
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/file-guidelines"
              className={navLinkClass(pathname === "/file-guidelines")}
            >
              File Guidelines
            </Link>

            <Link to="/about" className={navLinkClass(pathname === "/about")}>
              About Us
            </Link>

            <Link to="/contact" className={navLinkClass(pathname === "/contact")}>
              Contact
            </Link>
          </nav>

          {/* Search & Actions */}
          <div className="hidden sm:flex items-center gap-2.5 flex-1 justify-end max-w-md">
            <form
              onSubmit={handleSearchSubmit}
              className="hidden xl:flex items-center flex-1 max-w-[230px] relative"
            >
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-[13px] bg-slate-100/80 border border-slate-200/80 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0284c7]/25 focus:border-[#0284c7] focus:bg-white transition-all text-slate-800 placeholder:text-slate-400"
              />
            </form>

            <Link
              to="/my-orders"
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-semibold rounded-lg border transition-colors whitespace-nowrap ${
                pathname === "/my-orders"
                  ? "bg-sky-50 text-[#0284c7] border-sky-200"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50 hover:border-slate-300"
              }`}
            >
              <PackageSearch className="w-4 h-4 text-[#0284c7]" />
              My Orders
            </Link>

            <Link
              to="/upload-artwork"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-semibold text-white bg-[#0284c7] hover:bg-[#0369a1] rounded-lg shadow-sm shadow-sky-600/20 transition-all whitespace-nowrap"
            >
              <FileUp className="w-4 h-4" />
              Upload Artwork
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-slate-700 hover:text-slate-900 rounded-lg hover:bg-slate-100"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-4">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0284c7]"
            />
          </form>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <Link
              to="/my-orders"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-slate-700 bg-slate-100 rounded-lg text-center"
            >
              <PackageSearch className="w-3.5 h-3.5 text-[#0284c7]" />
              My Orders
            </Link>
            <Link
              to="/upload-artwork"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-bold text-white bg-[#0284c7] rounded-lg text-center shadow"
            >
              <FileUp className="w-3.5 h-3.5" />
              Upload Artwork
            </Link>
          </div>

          <div className="border-t border-slate-100 pt-3 space-y-1.5">
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2 pb-1">
              Printing Categories
            </div>
            <Link
              to="/services"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-2 py-2 text-sm font-semibold text-[#0284c7] hover:bg-slate-50 rounded-lg"
            >
              All Printing Services
            </Link>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/categories/${cat.slug}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 px-2 py-1.5 text-sm text-slate-700 hover:bg-slate-50 rounded-lg"
                >
                  <div className="w-8 h-8 rounded-md bg-slate-50 border border-slate-200/70 p-1 flex-shrink-0 flex items-center justify-center">
                    {cat.image_url ? (
                      <img
                        src={cat.image_url}
                        alt={cat.name}
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <Layers className="w-4 h-4 text-slate-400" />
                    )}
                  </div>
                  <span className="truncate font-medium">{cat.name}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-100 pt-3 space-y-1 text-sm text-slate-600">
            <Link
              to="/file-guidelines"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-2 py-1.5 hover:text-[#0284c7]"
            >
              File Preparation Guidelines
            </Link>
            <Link
              to="/about"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-2 py-1.5 hover:text-[#0284c7]"
            >
              About Idea Print
            </Link>
            <Link
              to="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-2 py-1.5 hover:text-[#0284c7]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
