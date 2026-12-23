import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search,
  ShoppingBag,
  User,
  Heart,
  Menu,
  X,
  ChevronDown,
  Phone,
  ShieldCheck,
  ArrowRight,
  Layers,
} from 'lucide-react';
import type { RootState } from '../../store';
import { setCartDrawer } from '../../store/cartSlice';
import { apiRequest } from '../../lib/api';
import { INITIAL_CATEGORIES } from '../../lib/initialCatalog';
import type { Category } from '../../types';

export const Navbar: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector((s: RootState) => s.cart.items);
  const wishlistCount = useSelector((s: RootState) => s.auth.wishlistIds.length);
  const user = useSelector((s: RootState) => s.auth.user);

  const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Array<{ id: string; name: string; slug: string; basePrice: number; images: string[] }>>([]);

  useEffect(() => {
    const q = searchQuery.trim();
    if (!q) {
      setSearchResults([]);
      return;
    }
    const t = setTimeout(() => {
      apiRequest<Array<{ id: string; name: string; slug: string; basePrice: number; images: string[] }>>(
        `/products?search=${encodeURIComponent(q)}&limit=5`,
      )
        .then(setSearchResults)
        .catch(() => setSearchResults([]));
    }, 180);
    return () => clearTimeout(t);
  }, [searchQuery]);

  useEffect(() => {
    apiRequest<Category[]>('/categories')
      .then((data) => {
        if (data.length > 0) setCategories(data);
      })
      .catch(() => {});
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setMobileOpen(false);
    }
  };

  const totalQty = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-lg border-b border-gray-200/80">
      {/* Slim Announcement Bar */}
      <div className="bg-[#0c111a] text-white text-[11px] py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-medium tracking-wide truncate">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="truncate">
              Free Commercial Ground Freight on Orders $250+ • 24–48hr Express Turnaround
            </span>
          </div>
          <div className="hidden md:flex items-center gap-5 text-slate-300 shrink-0">
            <a href="tel:+12812361368" className="flex items-center gap-1.5 hover:text-white transition whitespace-nowrap">
              <Phone className="w-3 h-3" /> +1 (281) 236-1368
            </a>
            <Link to="/track-order" className="hover:text-white transition whitespace-nowrap">
              Track Order
            </Link>
            <a
              href="http://localhost:5174"
              target="_blank"
              rel="noreferrer"
              className="text-blue-300 hover:text-white font-semibold transition whitespace-nowrap"
            >
              Admin Console ↗
            </a>
          </div>
        </div>
      </div>

      {/* Main Header — Single-Line Clean Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-[72px] gap-6">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
            <img
              src="/images/idea-print-logo.avif"
              alt="Idea Print"
              className="h-10 w-auto object-contain"
            />
          </Link>

          {/* Single-line Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-7 text-[13px] font-medium text-ink-700">
            <Link to="/" className="whitespace-nowrap hover:text-brand-600 transition">
              Home
            </Link>
            <div
              className="relative"
              onMouseEnter={() => setMegaMenuOpen(true)}
              onMouseLeave={() => setMegaMenuOpen(false)}
            >
              <button
                type="button"
                onClick={() => navigate('/products')}
                className="flex items-center gap-1 py-2 whitespace-nowrap hover:text-brand-600 transition"
              >
                Products <ChevronDown className="w-3.5 h-3.5" />
              </button>

              <AnimatePresence>
                {megaMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.16 }}
                    className="absolute left-1/2 -translate-x-1/2 top-full w-[740px] bg-white border border-gray-200 rounded-2xl shadow-2xl p-6 z-50"
                  >
                    <div className="flex items-center justify-between pb-3 mb-4 border-b border-gray-100">
                      <span className="text-[11px] font-bold uppercase tracking-widest text-ink-500">
                        Commercial Print Categories
                      </span>
                      <Link
                        to="/products"
                        onClick={() => setMegaMenuOpen(false)}
                        className="text-xs font-semibold text-brand-600 hover:underline flex items-center gap-1"
                      >
                        View All Products <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      {categories.slice(0, 9).map((cat) => (
                        <Link
                          key={cat.id}
                          to={`/products?category=${cat.slug}`}
                          onClick={() => setMegaMenuOpen(false)}
                          className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 transition group"
                        >
                          <img
                            src={cat.imageUrl}
                            alt={cat.name}
                            className="w-11 h-11 rounded-lg object-cover bg-gray-100 shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-ink-900 group-hover:text-brand-600 truncate">
                              {cat.name}
                            </p>
                            <p className="text-[11px] text-ink-500 truncate">
                              {cat.productCount || 1}+ specs
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <Link to="/categories" className="whitespace-nowrap hover:text-brand-600 transition">
              Categories
            </Link>
            <Link
              to="/custom-printing"
              className="whitespace-nowrap text-brand-600 font-semibold hover:text-brand-700 transition"
            >
              Custom Printing
            </Link>
            <Link to="/services" className="whitespace-nowrap hover:text-brand-600 transition">
              Services
            </Link>
            <Link to="/about" className="whitespace-nowrap hover:text-brand-600 transition">
              About Us
            </Link>
            <Link to="/contact" className="whitespace-nowrap hover:text-brand-600 transition">
              Contact
            </Link>
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 text-ink-700 hover:text-brand-600 hover:bg-gray-100 rounded-xl transition"
              aria-label="Search"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            <Link
              to="/products?wishlist=true"
              className="relative p-2 text-ink-700 hover:text-brand-600 hover:bg-gray-100 rounded-xl transition"
              aria-label="Wishlist"
            >
              <Heart className="w-[18px] h-[18px]" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-accent-500 text-white text-[10px] font-bold flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link
              to={user ? '/account' : '/login'}
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-[13px] font-medium text-ink-700 hover:text-brand-600 hover:bg-gray-100 rounded-xl transition whitespace-nowrap"
            >
              <User className="w-4 h-4" />
              <span>{user ? user.firstName : 'Sign In'}</span>
            </Link>

            <button
              type="button"
              onClick={() => dispatch(setCartDrawer(true))}
              className="flex items-center gap-2 px-3.5 py-2 bg-ink-900 text-white text-xs font-semibold rounded-xl hover:bg-brand-600 transition whitespace-nowrap"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Cart</span>
              <span className="px-1.5 py-0.5 text-[11px] rounded-md bg-white/20 font-mono">
                {totalQty}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-ink-700 hover:bg-gray-100 rounded-xl"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Expandable Search Bar with Instant Suggestions */}
        <AnimatePresence>
          {searchOpen && (
            <motion.form
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              onSubmit={handleSearch}
              className="pb-4 overflow-hidden space-y-2.5"
            >
              <div className="relative">
                <Search className="w-4 h-4 text-brand-600 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search truck banner print, magnetic signs, vinyl banners, standee, cards..."
                  className="w-full pl-11 pr-24 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:bg-white focus:border-brand-600"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 px-3.5 py-1.5 bg-brand-600 text-white text-xs font-semibold rounded-lg hover:bg-brand-700"
                >
                  Search
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="text-ink-500 font-medium">Popular:</span>
                {['Truck Banner', 'Magnetic', 'Vinyl Banner', 'Standee', 'Business Cards', 'Floor'].map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setSearchQuery(tag)}
                    className="px-2.5 py-1 rounded-full bg-gray-100 hover:bg-brand-50 hover:text-brand-700 text-ink-700 transition"
                  >
                    {tag}
                  </button>
                ))}
              </div>

              {searchResults.length > 0 && (
                <div className="bg-white border border-gray-200 rounded-xl divide-y divide-gray-100 shadow-sm">
                  {searchResults.map((p) => (
                    <Link
                      key={p.id}
                      to={`/products/${p.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center justify-between px-4 py-2.5 hover:bg-gray-50 transition"
                    >
                      <div className="flex items-center gap-3">
                        <img src={p.images[0]} alt={p.name} className="w-9 h-9 rounded-lg object-cover border border-gray-200" />
                        <span className="text-xs font-semibold text-ink-900">{p.name}</span>
                      </div>
                      <span className="text-xs font-mono font-bold text-brand-600">
                        From ${p.basePrice.toFixed(2)}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </motion.form>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden border-t border-gray-200 bg-white overflow-hidden"
          >
            <div className="p-4 space-y-3">
              <div className="grid grid-cols-2 gap-2 text-sm font-medium">
                {[
                  { label: 'Home', to: '/' },
                  { label: 'Products', to: '/products' },
                  { label: 'Categories', to: '/categories' },
                  { label: 'Custom Printing', to: '/custom-printing' },
                  { label: 'Services', to: '/services' },
                  { label: 'About Us', to: '/about' },
                  { label: 'Contact', to: '/contact' },
                  { label: 'Track Order', to: '/track-order' },
                ].map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-2 rounded-xl bg-gray-50 hover:bg-brand-50 text-ink-900"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
