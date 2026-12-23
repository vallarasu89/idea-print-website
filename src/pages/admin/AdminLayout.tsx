import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
  LayoutDashboard,
  Package,
  FolderTree,
  Sliders,
  DollarSign,
  ShoppingCart,
  FileImage,
  Printer,
  CreditCard,
  Users,
  Truck,
  Tag,
  Star,
  Globe,
  Shield,
  BarChart3,
  Bell,
  History,
  Settings,
  Menu,
  LogOut,
  ExternalLink,
  Search,
} from 'lucide-react';
import type { RootState } from '../../store';
import { logout, setCredentials } from '../../store/authSlice';
import { apiRequest } from '../../lib/api';
import type { User } from '../../types';

export const ADMIN_NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/admin' },
  { id: 'products', label: 'Products', icon: Package, path: '/admin/products' },
  { id: 'categories', label: 'Categories', icon: FolderTree, path: '/admin/categories' },
  { id: 'attributes', label: 'Product Attributes', icon: Sliders, path: '/admin/attributes' },
  { id: 'pricing', label: 'Pricing Management', icon: DollarSign, path: '/admin/pricing' },
  { id: 'orders', label: 'Orders', icon: ShoppingCart, path: '/admin/orders' },
  { id: 'artwork', label: 'Artwork Management', icon: FileImage, path: '/admin/artwork' },
  { id: 'production', label: 'Production Management', icon: Printer, path: '/admin/production' },
  { id: 'payments', label: 'Payments', icon: CreditCard, path: '/admin/payments' },
  { id: 'customers', label: 'Customers', icon: Users, path: '/admin/customers' },
  { id: 'shipping', label: 'Shipping', icon: Truck, path: '/admin/shipping' },
  { id: 'coupons', label: 'Coupons & Offers', icon: Tag, path: '/admin/coupons' },
  { id: 'reviews', label: 'Reviews', icon: Star, path: '/admin/reviews' },
  { id: 'cms', label: 'Website CMS', icon: Globe, path: '/admin/cms' },
  { id: 'staff', label: 'Staff & Roles', icon: Shield, path: '/admin/staff' },
  { id: 'reports', label: 'Reports', icon: BarChart3, path: '/admin/reports' },
  { id: 'notifications', label: 'Notifications', icon: Bell, path: '/admin/notifications' },
  { id: 'audit', label: 'Audit Logs', icon: History, path: '/admin/audit' },
  { id: 'settings', label: 'Settings', icon: Settings, path: '/admin/settings' },
];

export const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((s: RootState) => s.auth.user);

  const [collapsed, setCollapsed] = useState(false);
  const [email, setEmail] = useState('admin@ideaprint.com');
  const [password, setPassword] = useState('Admin@12345');
  const [loginError, setLoginError] = useState<string | null>(null);

  if (!user || user.userType !== 'STAFF') {
    const handleAdminLogin = async (e: React.FormEvent) => {
      e.preventDefault();
      setLoginError(null);
      try {
        const res = await apiRequest<{ accessToken: string; user: User }>('/auth/login', {
          method: 'POST',
          body: JSON.stringify({ email, password }),
        });
        dispatch(setCredentials({ user: res.user, accessToken: res.accessToken }));
      } catch (err) {
        setLoginError(err instanceof Error ? err.message : 'Login failed');
      }
    };

    return (
      <div className="min-h-screen bg-[#F4F6F8] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white border border-gray-200 rounded-2xl p-8 shadow-sm space-y-5">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-600">
              Enterprise Operations
            </span>
            <h1 className="font-display font-bold text-2xl text-ink-900 mt-1">
              Idea Print Admin Portal
            </h1>
            <p className="text-xs text-ink-500 mt-1">
              Sign in with a Staff / Administrator account to manage catalog, pricing, orders, and
              production.
            </p>
          </div>
          <form onSubmit={handleAdminLogin} className="space-y-4">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-lg"
              placeholder="Admin Email"
            />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-lg"
              placeholder="Password"
            />
            {loginError && <p className="text-xs text-red-600">{loginError}</p>}
            <button
              type="submit"
              className="w-full py-2.5 bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold rounded-lg"
            >
              Sign In to Admin Dashboard
            </button>
          </form>
          <p className="text-xs text-ink-500 text-center">
            Demo Staff: <code>admin@ideaprint.com</code> / <code>Admin@12345</code>
          </p>
          <Link to="/" className="block text-center text-xs text-brand-600 hover:underline">
            ← Return to Customer Storefront
          </Link>
        </div>
      </div>
    );
  }

  const currentNav =
    ADMIN_NAV.find((n) => n.path === location.pathname) || ADMIN_NAV[0];

  return (
    <div className="min-h-screen bg-[#F4F6F8] flex">
      {/* Sidebar */}
      <aside
        className={`bg-white border-r border-gray-200 flex flex-col transition-all duration-200 shrink-0 ${
          collapsed ? 'w-16' : 'w-64'
        }`}
      >
        <div className="h-16 px-4 flex items-center justify-between border-b border-gray-200">
          {!collapsed && (
            <Link to="/admin" className="font-display font-extrabold text-base text-ink-900">
              IDEA PRINT <span className="text-brand-600">ADMIN</span>
            </Link>
          )}
          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 rounded-lg text-ink-500 hover:bg-gray-100"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
          {ADMIN_NAV.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.id}
                to={item.path}
                title={item.label}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition ${
                  active
                    ? 'bg-brand-600 text-white shadow-xs'
                    : 'text-ink-700 hover:bg-gray-100'
                }`}
              >
                <item.icon className="w-4 h-4 shrink-0" />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-gray-200 px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-ink-500">
            <span>Admin</span>
            <span>/</span>
            <span className="font-semibold text-ink-900">{currentNav.label}</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center relative">
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3" />
              <input
                type="text"
                placeholder="Global search..."
                className="pl-8 pr-3 py-1.5 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:outline-none"
              />
            </div>

            <Link
              to="/"
              className="text-xs font-semibold text-brand-600 hover:underline inline-flex items-center gap-1"
            >
              Storefront <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <div className="flex items-center gap-2 pl-3 border-l border-gray-200">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-semibold text-ink-900">
                  {user.firstName} {user.lastName}
                </p>
                <p className="text-[10px] text-ink-500">{user.roleName || 'Staff'}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  dispatch(logout());
                  navigate('/');
                }}
                className="p-2 text-ink-500 hover:text-red-600 rounded-lg hover:bg-gray-100"
                title="Sign Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
};
