import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, Tag, ArrowRight, ShoppingBag, FileCheck2 } from 'lucide-react';
import type { RootState } from '../store';
import { applyCoupon, clearCoupon, removeFromCart, updateCartQuantity } from '../store/cartSlice';
import { apiRequest } from '../lib/api';

export const CartPage: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, couponCode, discountAmount } = useSelector((s: RootState) => s.cart);
  const [codeInput, setCodeInput] = useState('');
  const [couponError, setCouponError] = useState<string | null>(null);

  const subtotal = items.reduce((sum, i) => sum + i.totalPrice, 0);
  const shipping = subtotal >= 250 || subtotal === 0 ? 0 : 19.5;
  const taxable = Math.max(0, subtotal - discountAmount);
  const tax = Number((taxable * 0.0825).toFixed(2));
  const grandTotal = Number((taxable + tax + shipping).toFixed(2));

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError(null);
    try {
      const res = await apiRequest<{ code: string; discountAmount: number }>('/coupons/validate', {
        method: 'POST',
        body: JSON.stringify({ code: codeInput, subtotal }),
      });
      dispatch(applyCoupon(res));
    } catch (err) {
      setCouponError(err instanceof Error ? err.message : 'Invalid coupon');
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[65vh] flex flex-col items-center justify-center px-4 text-center">
        <ShoppingBag className="w-14 h-14 text-gray-300 mb-4" />
        <h1 className="font-display font-bold text-2xl text-ink-900">Your Print Cart is Empty</h1>
        <p className="text-sm text-ink-500 mt-1 max-w-md">
          Explore our commercial printing catalog or configure custom banners, signs, and cards.
        </p>
        <Link
          to="/products"
          className="mt-6 px-6 py-3 rounded-lg bg-brand-600 text-white text-sm font-semibold hover:bg-brand-700"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-display font-bold text-3xl text-ink-900 mb-8">Shopping Cart</h1>

        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-gray-200 rounded-xl p-5 flex flex-col sm:flex-row gap-5"
              >
                <img
                  src={item.productImage}
                  alt={item.productName}
                  className="w-28 h-24 rounded-lg object-cover border border-gray-200 shrink-0"
                />
                <div className="flex-1 space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      to={`/products/${item.productSlug}`}
                      className="font-display font-bold text-base text-ink-900 hover:text-brand-600"
                    >
                      {item.productName}
                    </Link>
                    <button
                      type="button"
                      onClick={() => dispatch(removeFromCart(item.id))}
                      className="text-gray-400 hover:text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-ink-500">
                    Size: <span className="font-medium text-ink-800">{item.sizeLabel}</span> •
                    Material: <span className="font-medium text-ink-800">{item.materialName}</span>
                  </p>
                  <p className="text-xs text-ink-500">
                    Finishing:{' '}
                    {item.finishingNames.length > 0 ? item.finishingNames.join(', ') : 'Standard Trim'}{' '}
                    • Speed: <span className="font-semibold">{item.productionSpeed}</span>
                  </p>
                  {item.artwork ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-emerald-50 text-emerald-700 text-xs font-medium">
                      <FileCheck2 className="w-3.5 h-3.5" /> Artwork: {item.artwork.fileName}
                    </span>
                  ) : (
                    <span className="inline-block text-xs text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded">
                      Artwork pending upload
                    </span>
                  )}

                  <div className="flex items-center justify-between pt-3">
                    <div className="flex items-center border border-gray-200 rounded-lg">
                      <button
                        type="button"
                        onClick={() =>
                          dispatch(updateCartQuantity({ id: item.id, quantity: item.quantity - 1 }))
                        }
                        className="p-1.5 hover:bg-gray-100"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 text-sm font-mono font-semibold">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() =>
                          dispatch(updateCartQuantity({ id: item.id, quantity: item.quantity + 1 }))
                        }
                        className="p-1.5 hover:bg-gray-100"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-ink-500 block">
                        ${item.unitPrice.toFixed(2)} / unit
                      </span>
                      <span className="font-display font-bold text-lg text-ink-900">
                        ${item.totalPrice.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">
              <h2 className="font-display font-bold text-lg text-ink-900">Order Summary</h2>

              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={codeInput}
                    onChange={(e) => setCodeInput(e.target.value)}
                    placeholder="Coupon (try PRINT15)"
                    className="w-full pl-9 pr-3 py-2 text-xs border border-gray-300 rounded-lg"
                  />
                </div>
                <button
                  type="submit"
                  className="px-3.5 py-2 bg-ink-900 text-white text-xs font-semibold rounded-lg hover:bg-black"
                >
                  Apply
                </button>
              </form>
              {couponError && <p className="text-xs text-red-600">{couponError}</p>}
              {couponCode && (
                <div className="flex items-center justify-between text-xs bg-emerald-50 text-emerald-800 px-3 py-2 rounded-lg">
                  <span>
                    Coupon <strong>{couponCode}</strong> applied (-${discountAmount.toFixed(2)})
                  </span>
                  <button
                    type="button"
                    onClick={() => dispatch(clearCoupon())}
                    className="underline font-semibold"
                  >
                    Remove
                  </button>
                </div>
              )}

              <div className="space-y-2.5 text-sm pt-2 border-t border-gray-100">
                <div className="flex justify-between text-ink-600">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Discount</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-ink-600">
                  <span>Estimated Tax (8.25%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-ink-600">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between font-display font-bold text-lg text-ink-900 pt-3 border-t border-gray-200">
                  <span>Grand Total</span>
                  <span>${grandTotal.toFixed(2)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => navigate('/checkout')}
                className="w-full py-3.5 px-5 bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold rounded-xl flex items-center justify-center gap-2 transition"
              >
                Proceed to Checkout <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                to="/products"
                className="block text-center text-xs font-semibold text-brand-600 hover:underline"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
