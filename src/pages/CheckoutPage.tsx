import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  CheckCircle2,
  CreditCard,
  FileDown,
  Lock,
  ShieldAlert,
} from 'lucide-react';
import type { RootState } from '../store';
import { clearCart } from '../store/cartSlice';
import { apiRequest } from '../lib/api';
import type { OrderRecord } from '../types';

interface PaymentSettings {
  referenceSource: string;
  verificationStatus: string;
  notice: string;
  configuredProviders: Array<{
    code: string;
    label: string;
    description: string;
    enabled: boolean;
    mode: string;
  }>;
}

export const CheckoutPage: React.FC = () => {
  const dispatch = useDispatch();
  const { items, couponCode, discountAmount } = useSelector((s: RootState) => s.cart);
  const user = useSelector((s: RootState) => s.auth.user);

  const [paymentSettings, setPaymentSettings] = useState<PaymentSettings | null>(null);
  const [customerName, setCustomerName] = useState(
    user ? `${user.firstName} ${user.lastName}` : '',
  );
  const [customerEmail, setCustomerEmail] = useState(user?.email || '');
  const [customerPhone, setCustomerPhone] = useState(user?.phone || '');
  const [address, setAddress] = useState('1200 Commercial Parkway, Suite 400');
  const [city, setCity] = useState('Houston');
  const [stateCode, setStateCode] = useState('TX');
  const [zip, setZip] = useState('77477');
  const [deliveryMethod, setDeliveryMethod] = useState('Commercial Ground Freight');
  const [submitting, setSubmitting] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<OrderRecord | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    apiRequest<PaymentSettings>('/payment-settings').then(setPaymentSettings).catch(() => {});
  }, []);

  const subtotal = items.reduce((sum, i) => sum + i.totalPrice, 0);
  const shippingAmount =
    deliveryMethod === 'Express Air Freight' ? 45 : subtotal >= 250 ? 0 : 19.5;
  const taxable = Math.max(0, subtotal - discountAmount);
  const taxAmount = Number((taxable * 0.0825).toFixed(2));
  const grandTotal = Number((taxable + taxAmount + shippingAmount).toFixed(2));

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const order = await apiRequest<OrderRecord>('/orders', {
        method: 'POST',
        body: JSON.stringify({
          customerName,
          customerEmail,
          customerPhone,
          deliveryMethod,
          paymentProvider:
            paymentSettings?.configuredProviders[0]?.code || 'IMAGELED_VERIFIED_PLACEHOLDER',
          idempotencyKey: `idem-${Date.now()}`,
          subtotal,
          discountAmount,
          taxAmount,
          shippingAmount,
          grandTotal,
          items,
          shippingAddress: { address, city, state: stateCode, zip },
        }),
      });
      setPlacedOrder(order);
      dispatch(clearCart());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to place order');
    } finally {
      setSubmitting(false);
    }
  };

  if (placedOrder) {
    return (
      <div className="bg-gray-50 min-h-screen py-14 px-4">
        <div className="max-w-2xl mx-auto bg-white border border-gray-200 rounded-2xl p-8 space-y-6 shadow-sm">
          <div className="flex items-center gap-3 text-emerald-700">
            <CheckCircle2 className="w-8 h-8 shrink-0" />
            <div>
              <h1 className="font-display font-bold text-2xl text-ink-900">
                Order Recorded: {placedOrder.orderNumber}
              </h1>
              <p className="text-sm text-ink-500">
                Status: <strong className="text-ink-900">{placedOrder.status}</strong> • Payment:{' '}
                <strong className="text-amber-700">{placedOrder.paymentStatus}</strong>
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1">
            <p className="font-bold flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4" /> Reference Payment Verification Pending
            </p>
            <p>
              Per project payment compliance, this order is NOT marked as paid. Once the verified
              payment options from <strong>imageledsolutions.com</strong> are confirmed and wired,
              server-side payment verification will finalize the transaction.
            </p>
          </div>

          <div className="border-t border-gray-200 pt-4 text-sm space-y-2">
            <div className="flex justify-between">
              <span className="text-ink-500">Transaction Reference</span>
              <span className="font-mono font-semibold">{placedOrder.transactionRef}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-500">Grand Total</span>
              <span className="font-display font-bold text-lg">
                ${placedOrder.grandTotal.toFixed(2)}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="px-4 py-2.5 rounded-lg border border-gray-300 text-sm font-semibold text-ink-900 hover:bg-gray-50 inline-flex items-center gap-2"
            >
              <FileDown className="w-4 h-4" /> Print / Save Invoice
            </button>
            <Link
              to={`/track-order?order=${placedOrder.orderNumber}`}
              className="px-5 py-2.5 rounded-lg bg-brand-600 text-white text-sm font-semibold hover:bg-brand-700"
            >
              Track Order Lifecycle
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-display font-bold text-3xl text-ink-900 mb-8">Secure Checkout</h1>

        <form onSubmit={handleSubmitOrder} className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-6">
            {/* Customer Info */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">
              <h2 className="font-display font-bold text-lg text-ink-900">
                1. Customer & Contact Information
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-ink-700 mb-1">Full Name</label>
                  <input
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-700 mb-1">
                    Business Email
                  </label>
                  <input
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-700 mb-1">Phone</label>
                  <input
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-lg"
                  />
                </div>
              </div>
            </div>

            {/* Shipping & Delivery */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">
              <h2 className="font-display font-bold text-lg text-ink-900">
                2. Shipping Address & Delivery Method
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-ink-700 mb-1">
                    Street Address
                  </label>
                  <input
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-700 mb-1">City</label>
                  <input
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-lg"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-ink-700 mb-1">State</label>
                    <input
                      required
                      value={stateCode}
                      onChange={(e) => setStateCode(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-ink-700 mb-1">ZIP</label>
                    <input
                      required
                      value={zip}
                      onChange={(e) => setZip(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm border border-gray-300 rounded-lg"
                    />
                  </div>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3 pt-2">
                {['Commercial Ground Freight', 'Express Air Freight'].map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setDeliveryMethod(method)}
                    className={`p-3.5 rounded-xl border text-left text-sm transition ${
                      deliveryMethod === method
                        ? 'border-brand-600 bg-brand-50/70 font-semibold text-brand-900'
                        : 'border-gray-200 text-ink-700'
                    }`}
                  >
                    {method}
                    <span className="block text-xs text-ink-500 font-normal mt-0.5">
                      {method === 'Express Air Freight'
                        ? '$45.00 • Priority 2-Day'
                        : subtotal >= 250
                          ? 'FREE (Over $250)'
                          : '$19.50 • 3–5 Business Days'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Reference Payment Integration Placeholder */}
            <div className="bg-white border-2 border-amber-300 rounded-xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display font-bold text-lg text-ink-900 flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-brand-600" /> 3. Payment Selection
                </h2>
                <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800">
                  <ShieldAlert className="w-3.5 h-3.5" /> Pending Reference Verification
                </span>
              </div>

              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-1.5">
                <p className="font-bold">
                  Reference Checkout Inspection Notice (imageledsolutions.com)
                </p>
                <p>
                  {paymentSettings?.notice ||
                    'Payment providers from imageledsolutions.com could not be verified because the site uses a private booking/quote portal and browser remote debugging was unavailable. No unverified payment methods (Stripe, Razorpay, PayPal, etc.) have been substituted.'}
                </p>
              </div>

              <div className="p-4 rounded-xl border border-brand-600 bg-brand-50/40 flex items-start gap-3">
                <input type="radio" checked readOnly className="mt-1 accent-brand-600" />
                <div>
                  <p className="font-semibold text-sm text-ink-900">
                    Verified Payment Integration Placeholder (Image LED Solutions Reference)
                  </p>
                  <p className="text-xs text-ink-500 mt-0.5">
                    Submits your order in <strong>PAYMENT_PENDING</strong> state with an idempotent
                    transaction record. Ready for immediate binding once reference checkout
                    screenshots are provided.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-4">
            <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-4 sticky top-24">
              <h2 className="font-display font-bold text-lg text-ink-900">Order Summary</h2>
              <div className="divide-y divide-gray-100 max-h-60 overflow-y-auto">
                {items.map((i) => (
                  <div key={i.id} className="py-2.5 flex justify-between text-xs gap-2">
                    <div>
                      <p className="font-semibold text-ink-900">{i.productName}</p>
                      <p className="text-ink-500">
                        Qty {i.quantity} • {i.sizeLabel}
                      </p>
                    </div>
                    <span className="font-mono font-semibold">${i.totalPrice.toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-2 text-sm pt-3 border-t border-gray-100">
                <div className="flex justify-between text-ink-600">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Coupon ({couponCode})</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-ink-600">
                  <span>Tax (8.25%)</span>
                  <span>${taxAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-ink-600">
                  <span>Shipping</span>
                  <span>{shippingAmount === 0 ? 'FREE' : `$${shippingAmount.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between font-display font-bold text-lg text-ink-900 pt-3 border-t border-gray-200">
                  <span>Total</span>
                  <span>${grandTotal.toFixed(2)}</span>
                </div>
              </div>

              {error && <p className="text-xs text-red-600">{error}</p>}

              <button
                type="submit"
                disabled={submitting || items.length === 0}
                className="w-full py-3.5 px-5 bg-brand-600 hover:bg-brand-700 disabled:opacity-50 text-white text-sm font-semibold rounded-xl flex items-center justify-center gap-2 transition"
              >
                <Lock className="w-4 h-4" />
                {submitting ? 'Submitting Order...' : 'Submit Order (Payment Pending)'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
