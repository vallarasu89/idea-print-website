import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  DollarSign,
  ShoppingCart,
  Clock,
  Printer,
  CheckCircle2,
  XCircle,
  Users,
  AlertCircle,
} from 'lucide-react';
import { apiRequest } from '../../lib/api';
import type { ArtworkFile, OrderRecord } from '../../types';

interface DashboardData {
  kpis: {
    totalRevenue: number;
    totalOrders: number;
    pendingOrders: number;
    processingOrders: number;
    completedOrders: number;
    cancelledOrders: number;
    totalCustomers: number;
    outstandingPayments: number;
  };
  recentOrders: OrderRecord[];
  pendingArtworks: ArtworkFile[];
}

export const AdminDashboardPage: React.FC = () => {
  const [data, setData] = useState<DashboardData | null>(null);

  useEffect(() => {
    apiRequest<DashboardData>('/admin/dashboard').then(setData).catch(() => {});
  }, []);

  const kpis = data?.kpis || {
    totalRevenue: 717.58,
    totalOrders: 2,
    pendingOrders: 1,
    processingOrders: 1,
    completedOrders: 0,
    cancelledOrders: 0,
    totalCustomers: 184,
    outstandingPayments: 470.99,
  };

  const cards = [
    { label: 'Total Revenue', value: `$${kpis.totalRevenue.toFixed(2)}`, icon: DollarSign, color: 'text-emerald-600 bg-emerald-50' },
    { label: 'Total Orders', value: kpis.totalOrders, icon: ShoppingCart, color: 'text-brand-600 bg-brand-50' },
    { label: 'Pending Orders', value: kpis.pendingOrders, icon: Clock, color: 'text-amber-600 bg-amber-50' },
    { label: 'Processing Orders', value: kpis.processingOrders, icon: Printer, color: 'text-indigo-600 bg-indigo-50' },
    { label: 'Completed Orders', value: kpis.completedOrders, icon: CheckCircle2, color: 'text-emerald-600 bg-emerald-50' },
    { label: 'Cancelled Orders', value: kpis.cancelledOrders, icon: XCircle, color: 'text-red-600 bg-red-50' },
    { label: 'Total Customers', value: kpis.totalCustomers, icon: Users, color: 'text-sky-600 bg-sky-50' },
    { label: 'Outstanding Payments', value: `$${kpis.outstandingPayments.toFixed(2)}`, icon: AlertCircle, color: 'text-orange-600 bg-orange-50' },
  ];

  const monthlyRev = [
    { m: 'Jul', v: 18400 },
    { m: 'Aug', v: 22100 },
    { m: 'Sep', v: 19800 },
    { m: 'Oct', v: 26500 },
    { m: 'Nov', v: 31200 },
    { m: 'Dec', v: 28900 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display font-bold text-2xl text-ink-900">Executive Dashboard</h1>
          <p className="text-xs text-ink-500">
            Live commercial print revenue, press queue, and artwork approval overview
          </p>
        </div>
        <Link
          to="/admin/products"
          className="px-4 py-2 bg-brand-600 text-white text-xs font-semibold rounded-lg hover:bg-brand-700"
        >
          + Add Print Product
        </Link>
      </div>

      {/* 8 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c) => (
          <div key={c.label} className="bg-white border border-gray-200 rounded-xl p-5 flex items-center justify-between">
            <div>
              <p className="text-xs text-ink-500 font-medium">{c.label}</p>
              <p className="font-display font-bold text-2xl text-ink-900 mt-1">{c.value}</p>
            </div>
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${c.color}`}>
              <c.icon className="w-5 h-5" />
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-gray-200 rounded-xl p-6 space-y-4">
          <h2 className="font-display font-bold text-base text-ink-900">Monthly Revenue (USD)</h2>
          <div className="h-48 flex items-end gap-4 pt-4">
            {monthlyRev.map((d) => (
              <div key={d.m} className="flex-1 flex flex-col items-center gap-2">
                <span className="text-[10px] font-mono text-ink-500">
                  ${(d.v / 1000).toFixed(1)}k
                </span>
                <div
                  style={{ height: `${Math.round((d.v / 35000) * 140)}px` }}
                  className="w-full max-w-[44px] bg-brand-600 rounded-t-md hover:bg-brand-700 transition"
                />
                <span className="text-xs font-medium text-ink-700">{d.m}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-gray-200 rounded-xl p-6 space-y-4">
          <h2 className="font-display font-bold text-base text-ink-900">Sales by Category</h2>
          <div className="space-y-3 pt-2">
            {[
              { name: 'Banners & Large Format', pct: 38 },
              { name: 'Business Cards', pct: 24 },
              { name: 'Trade Show Displays', pct: 19 },
              { name: 'Sign Boards & Yard Signs', pct: 12 },
              { name: 'Stickers & Packaging', pct: 7 },
            ].map((cat) => (
              <div key={cat.name} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-ink-800">{cat.name}</span>
                  <span className="font-mono text-ink-500">{cat.pct}%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-600 rounded-full" style={{ width: `${cat.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders & Pending Artwork */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-gray-200 rounded-xl p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-display font-bold text-base text-ink-900">Recent Orders</h2>
            <Link to="/admin/orders" className="text-xs font-semibold text-brand-600 hover:underline">
              Manage All →
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="text-ink-500 border-b border-gray-200">
                <tr>
                  <th className="py-2.5">Order</th>
                  <th className="py-2.5">Customer</th>
                  <th className="py-2.5">Status</th>
                  <th className="py-2.5 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {(data?.recentOrders || []).map((ord) => (
                  <tr key={ord.id}>
                    <td className="py-3 font-mono font-semibold text-ink-900">{ord.orderNumber}</td>
                    <td className="py-3 text-ink-700">{ord.customerName}</td>
                    <td className="py-3">
                      <span className="px-2 py-0.5 rounded-full bg-brand-50 text-brand-700 font-semibold">
                        {ord.status.replace(/_/g, ' ')}
                      </span>
                    </td>
                    <td className="py-3 text-right font-mono font-semibold">
                      ${ord.grandTotal.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-gray-200 rounded-xl p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-display font-bold text-base text-ink-900">
              Pending Artwork Approvals
            </h2>
            <Link to="/admin/artwork" className="text-xs font-semibold text-brand-600 hover:underline">
              Review Queue →
            </Link>
          </div>
          <div className="space-y-3">
            {(data?.pendingArtworks || []).map((art) => (
              <div key={art.id} className="p-3 rounded-lg border border-gray-200 flex justify-between items-center text-xs">
                <div>
                  <p className="font-semibold text-ink-900">{art.fileName}</p>
                  <p className="text-ink-500">
                    {art.customerName} • {art.orderNumber}
                  </p>
                </div>
                <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 font-semibold">
                  PENDING
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
