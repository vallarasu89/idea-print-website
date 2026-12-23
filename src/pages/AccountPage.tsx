import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import {
  Package,
  User as UserIcon,
  FileImage,
  LogOut,
  FileDown,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import type { RootState } from '../store';
import { logout } from '../store/authSlice';
import { apiRequest } from '../lib/api';
import type { OrderRecord } from '../types';

export const AccountPage: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((s: RootState) => s.auth.user);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [tab, setTab] = useState<'orders' | 'profile' | 'artworks'>('orders');

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    apiRequest<OrderRecord[]>(`/orders?email=${encodeURIComponent(user.email)}`)
      .then(setOrders)
      .catch(() => {});
  }, [user, navigate]);

  if (!user) return null;

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-2xl text-ink-900">
              Welcome back, {user.firstName} {user.lastName}
            </h1>
            <p className="text-sm text-ink-500">{user.email}</p>
          </div>
          <div className="flex items-center gap-3">
            {user.userType === 'STAFF' && (
              <Link
                to="/admin"
                className="px-4 py-2 rounded-lg bg-brand-600 text-white text-xs font-semibold hover:bg-brand-700"
              >
                Open Admin Panel
              </Link>
            )}
            <button
              type="button"
              onClick={() => {
                dispatch(logout());
                navigate('/');
              }}
              className="px-4 py-2 rounded-lg border border-gray-300 text-xs font-semibold text-ink-700 hover:bg-gray-50 inline-flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </button>
          </div>
        </div>

        <div className="flex gap-2 border-b border-gray-200">
          {[
            { id: 'orders', label: 'My Orders & Tracking', icon: Package },
            { id: 'artworks', label: 'Artwork History', icon: FileImage },
            { id: 'profile', label: 'Profile & Addresses', icon: UserIcon },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as typeof tab)}
              className={`px-4 py-3 text-sm font-semibold flex items-center gap-2 border-b-2 transition ${
                tab === t.id
                  ? 'border-brand-600 text-brand-600'
                  : 'border-transparent text-ink-500 hover:text-ink-900'
              }`}
            >
              <t.icon className="w-4 h-4" /> {t.label}
            </button>
          ))}
        </div>

        {tab === 'orders' && (
          <div className="space-y-4">
            {orders.length === 0 ? (
              <div className="bg-white border border-gray-200 rounded-xl p-10 text-center">
                <p className="font-semibold text-ink-900">No print orders yet</p>
                <Link
                  to="/products"
                  className="inline-block mt-3 text-sm font-semibold text-brand-600 hover:underline"
                >
                  Explore Print Catalog →
                </Link>
              </div>
            ) : (
              orders.map((ord) => (
                <div
                  key={ord.id}
                  className="bg-white border border-gray-200 rounded-xl p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 pb-4">
                    <div>
                      <span className="font-mono font-bold text-base text-ink-900">
                        {ord.orderNumber}
                      </span>
                      <p className="text-xs text-ink-500">
                        Placed {new Date(ord.createdAt).toLocaleDateString()} • {ord.deliveryMethod}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 text-brand-700">
                        {ord.status.replace(/_/g, ' ')}
                      </span>
                      <span className="font-display font-bold text-lg text-ink-900">
                        ${ord.grandTotal.toFixed(2)}
                      </span>
                      <button
                        type="button"
                        onClick={() => window.print()}
                        className="p-2 border border-gray-200 rounded-lg text-ink-600 hover:bg-gray-50"
                        title="Download / Print Invoice"
                      >
                        <FileDown className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {ord.items.map((it) => (
                      <div key={it.id} className="flex justify-between text-sm">
                        <span>
                          <strong>{it.quantity}×</strong> {it.productName} ({it.sizeLabel})
                        </span>
                        <span className="font-mono">${it.totalPrice.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="bg-gray-50 rounded-lg p-3 space-y-1.5">
                    <p className="text-xs font-bold text-ink-700 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-brand-600" /> Latest Lifecycle Update
                    </p>
                    {ord.timeline.slice(-2).map((ev, idx) => (
                      <p key={idx} className="text-xs text-ink-600 flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>
                          <strong>{ev.title}:</strong> {ev.description}
                        </span>
                      </p>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {tab === 'artworks' && (
          <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-3">
            <h2 className="font-display font-bold text-lg text-ink-900">Submitted Print Artworks</h2>
            {orders.flatMap((o) => o.items).map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-3.5 rounded-lg border border-gray-200 text-sm"
              >
                <div>
                  <p className="font-semibold text-ink-900">{item.artworkFileName || 'Pending'}</p>
                  <p className="text-xs text-ink-500">{item.productName}</p>
                </div>
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700">
                  {item.artworkStatus || 'PENDING REVIEW'}
                </span>
              </div>
            ))}
          </div>
        )}

        {tab === 'profile' && (
          <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-4 max-w-xl">
            <h2 className="font-display font-bold text-lg text-ink-900">Account Details</h2>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-xs text-ink-500 block">First Name</span>
                <span className="font-semibold">{user.firstName}</span>
              </div>
              <div>
                <span className="text-xs text-ink-500 block">Last Name</span>
                <span className="font-semibold">{user.lastName}</span>
              </div>
              <div className="col-span-2">
                <span className="text-xs text-ink-500 block">Email</span>
                <span className="font-semibold">{user.email}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
