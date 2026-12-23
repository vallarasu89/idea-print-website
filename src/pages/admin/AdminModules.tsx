import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Plus,
  Download,
  RefreshCw,
} from 'lucide-react';
import { apiRequest } from '../../lib/api';
import type { ArtworkFile, Category, Coupon, OrderRecord, Product } from '../../types';

const productSchema = z.object({
  name: z.string().min(2),
  sku: z.string().min(2),
  categoryId: z.string().min(1),
  shortDesc: z.string().min(4),
  description: z.string().min(4),
  basePrice: z.coerce.number().positive(),
  minQuantity: z.coerce.number().int().min(1),
});

type ProductForm = z.infer<typeof productSchema>;

export const AdminProductsPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [showModal, setShowModal] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProductForm>({
    resolver: zodResolver(productSchema),
    defaultValues: { minQuantity: 1, basePrice: 49 },
  });

  const load = () => {
    apiRequest<Product[]>('/products').then(setProducts).catch(() => {});
    apiRequest<Category[]>('/categories').then(setCategories).catch(() => {});
  };

  useEffect(load, []);

  const onCreate = async (data: ProductForm) => {
    await apiRequest('/products', { method: 'POST', body: JSON.stringify(data) });
    reset();
    setShowModal(false);
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl text-ink-900">Product Management</h1>
          <p className="text-xs text-ink-500">Manage printing catalog, SKUs, and base pricing</p>
        </div>
        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="px-4 py-2 bg-brand-600 text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> Add Product
        </button>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-x-auto">
        <table className="w-full text-xs text-left">
          <thead className="bg-gray-50 text-ink-500 border-b border-gray-200">
            <tr>
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">SKU</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Base Price</th>
              <th className="px-4 py-3">Min Qty</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {products.map((p) => (
              <tr key={p.id}>
                <td className="px-4 py-3 font-semibold text-ink-900">{p.name}</td>
                <td className="px-4 py-3 font-mono text-ink-500">{p.sku}</td>
                <td className="px-4 py-3 text-ink-600">{p.categoryName}</td>
                <td className="px-4 py-3 font-mono font-semibold">${p.basePrice.toFixed(2)}</td>
                <td className="px-4 py-3 font-mono">{p.minQuantity}</td>
                <td className="px-4 py-3">
                  <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold">
                    Active
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form
            onSubmit={handleSubmit(onCreate)}
            className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl"
          >
            <h2 className="font-display font-bold text-lg text-ink-900">Add New Print Product</h2>
            <div className="grid grid-cols-2 gap-3">
              <input {...register('name')} placeholder="Product Name" className="px-3 py-2 text-sm border rounded-lg" />
              <input {...register('sku')} placeholder="SKU (e.g. IP-NEW-01)" className="px-3 py-2 text-sm border rounded-lg" />
            </div>
            {(errors.name || errors.sku) && <p className="text-xs text-red-600">Name & SKU are required</p>}
            <select {...register('categoryId')} className="w-full px-3 py-2 text-sm border rounded-lg">
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
            <input {...register('shortDesc')} placeholder="Short description" className="w-full px-3 py-2 text-sm border rounded-lg" />
            <textarea {...register('description')} rows={3} placeholder="Full specifications" className="w-full px-3 py-2 text-sm border rounded-lg" />
            <div className="grid grid-cols-2 gap-3">
              <input type="number" step="0.01" {...register('basePrice')} placeholder="Base Price" className="px-3 py-2 text-sm border rounded-lg" />
              <input type="number" {...register('minQuantity')} placeholder="Min Quantity" className="px-3 py-2 text-sm border rounded-lg" />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 text-xs font-semibold border rounded-lg">Cancel</button>
              <button type="submit" className="px-4 py-2 text-xs font-semibold bg-brand-600 text-white rounded-lg">Save Product</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export const AdminOrdersPage: React.FC = () => {
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const load = () => {
    void apiRequest<OrderRecord[]>('/orders').then(setOrders).catch(() => {});
  };
  useEffect(load, []);

  const updateStatus = async (id: string, status: string) => {
    await apiRequest(`/orders/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    load();
  };

  return (
    <div className="space-y-6">
      <h1 className="font-display font-bold text-2xl text-ink-900">Order Management</h1>
      <div className="bg-white border border-gray-200 rounded-xl overflow-x-auto">
        <table className="w-full text-xs text-left">
          <thead className="bg-gray-50 text-ink-500 border-b border-gray-200">
            <tr>
              <th className="px-4 py-3">Order #</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Payment</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Order Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {orders.map((ord) => (
              <tr key={ord.id}>
                <td className="px-4 py-3 font-mono font-semibold">{ord.orderNumber}</td>
                <td className="px-4 py-3">{ord.customerName} ({ord.customerEmail})</td>
                <td className="px-4 py-3">
                  <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 font-semibold">
                    {ord.paymentStatus}
                  </span>
                </td>
                <td className="px-4 py-3 font-mono font-semibold">${ord.grandTotal.toFixed(2)}</td>
                <td className="px-4 py-3">
                  <select
                    value={ord.status}
                    onChange={(e) => updateStatus(ord.id, e.target.value)}
                    className="px-2.5 py-1.5 border border-gray-300 rounded-lg text-xs bg-white"
                  >
                    {[
                      'NEW_ORDER',
                      'PAYMENT_PENDING',
                      'PAYMENT_VERIFIED',
                      'ARTWORK_REVIEW',
                      'ARTWORK_APPROVED',
                      'PRODUCTION_QUEUE',
                      'PRINTING',
                      'QUALITY_CHECK',
                      'READY_FOR_DISPATCH',
                      'SHIPPED',
                      'DELIVERED',
                      'CANCELLED',
                      'REFUND_PROCESSING',
                      'REFUNDED',
                    ].map((st) => (
                      <option key={st} value={st}>
                        {st.replace(/_/g, ' ')}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const AdminArtworkPage: React.FC = () => {
  const [artworks, setArtworks] = useState<ArtworkFile[]>([]);
  const load = () => {
    void apiRequest<ArtworkFile[]>('/artworks').then(setArtworks).catch(() => {});
  };
  useEffect(load, []);

  const handleReview = async (id: string, status: string) => {
    const adminNotes = window.prompt(`Prepress review note for ${status}:`) || '';
    await apiRequest(`/artworks/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status, adminNotes }),
    });
    load();
  };

  return (
    <div className="space-y-6">
      <h1 className="font-display font-bold text-2xl text-ink-900">Artwork Management</h1>
      <div className="grid md:grid-cols-2 gap-4">
        {artworks.map((art) => (
          <div key={art.id} className="bg-white border border-gray-200 rounded-xl p-5 space-y-3">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-semibold text-sm text-ink-900">{art.fileName}</p>
                <p className="text-xs text-ink-500">
                  {art.customerName} • Order {art.orderNumber || 'Draft'}
                </p>
              </div>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-gray-100 text-ink-800">
                {art.status.replace(/_/g, ' ')}
              </span>
            </div>
            {art.adminNotes && (
              <p className="text-xs bg-gray-50 p-2.5 rounded-lg text-ink-600">
                Note: {art.adminNotes}
              </p>
            )}
            <div className="flex flex-wrap gap-2 pt-2">
              <button
                type="button"
                onClick={() => handleReview(art.id, 'APPROVED')}
                className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold inline-flex items-center gap-1"
              >
                <CheckCircle2 className="w-3.5 h-3.5" /> Approve
              </button>
              <button
                type="button"
                onClick={() => handleReview(art.id, 'REVISION_REQUESTED')}
                className="px-3 py-1.5 rounded-lg bg-amber-600 text-white text-xs font-semibold inline-flex items-center gap-1"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Request Revision
              </button>
              <button
                type="button"
                onClick={() => handleReview(art.id, 'REJECTED')}
                className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-semibold inline-flex items-center gap-1"
              >
                <XCircle className="w-3.5 h-3.5" /> Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const AdminPaymentsPage: React.FC = () => {
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  useEffect(() => {
    apiRequest<OrderRecord[]>('/orders').then(setOrders).catch(() => {});
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="font-display font-bold text-2xl text-ink-900">
        Payments & Reference Gateway
      </h1>
      <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex gap-3">
        <AlertTriangle className="w-5 h-5 shrink-0 text-amber-700" />
        <div>
          <p className="font-bold">Image LED Solutions Reference Payment Notice</p>
          <p className="mt-0.5">
            Only verified payment providers from <code>https://imageledsolutions.com/</code> are
            permitted here. Unverified gateways (Stripe, Razorpay, PayPal, etc.) are intentionally
            excluded pending reference checkout verification.
          </p>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-x-auto">
        <table className="w-full text-xs text-left">
          <thead className="bg-gray-50 text-ink-500 border-b border-gray-200">
            <tr>
              <th className="px-4 py-3">Transaction Ref</th>
              <th className="px-4 py-3">Order #</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Provider</th>
              <th className="px-4 py-3">Amount</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {orders.map((o) => (
              <tr key={o.id}>
                <td className="px-4 py-3 font-mono">{o.transactionRef}</td>
                <td className="px-4 py-3 font-mono font-semibold">{o.orderNumber}</td>
                <td className="px-4 py-3">{o.customerName}</td>
                <td className="px-4 py-3 font-mono">{o.paymentProvider}</td>
                <td className="px-4 py-3 font-mono font-semibold">${o.grandTotal.toFixed(2)}</td>
                <td className="px-4 py-3">
                  <span className="px-2 py-0.5 rounded bg-brand-50 text-brand-700 font-semibold">
                    {o.paymentStatus}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const AdminGenericModulePage: React.FC<{ title: string; subtitle: string }> = ({
  title,
  subtitle,
}) => {
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  useEffect(() => {
    apiRequest<Coupon[]>('/coupons').then(setCoupons).catch(() => {});
  }, []);

  const exportCsv = () => {
    const csv = 'Module,Status,GeneratedAt\n' + `${title},Active,${new Date().toISOString()}`;
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.toLowerCase().replace(/\s+/g, '-')}-report.csv`;
    a.click();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl text-ink-900">{title}</h1>
          <p className="text-xs text-ink-500">{subtitle}</p>
        </div>
        <button
          type="button"
          onClick={exportCsv}
          className="px-3.5 py-2 border border-gray-300 bg-white rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-gray-50"
        >
          <Download className="w-3.5 h-3.5" /> Export CSV
        </button>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">
        <p className="text-sm text-ink-600">
          Enterprise <strong>{title}</strong> module connected to the Idea Print REST API.
        </p>
        {title === 'Coupons & Offers' && (
          <div className="grid sm:grid-cols-2 gap-3">
            {coupons.map((c) => (
              <div key={c.id} className="p-4 border border-gray-200 rounded-xl text-xs space-y-1">
                <p className="font-mono font-bold text-sm text-brand-600">{c.code}</p>
                <p className="text-ink-700">{c.description}</p>
                <p className="text-ink-500">Used: {c.usedCount} times</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
