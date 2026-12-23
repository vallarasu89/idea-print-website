import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, FileCheck2 } from 'lucide-react';
import type { RootState } from '../../store';
import { removeFromCart, setCartDrawer, updateCartQuantity } from '../../store/cartSlice';

export const CartDrawer: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, drawerOpen } = useSelector((s: RootState) => s.cart);

  const subtotal = items.reduce((sum, i) => sum + i.totalPrice, 0);

  return (
    <AnimatePresence>
      {drawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => dispatch(setCartDrawer(false))}
            className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl z-50 flex flex-col"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-brand-600" />
                <h2 className="font-display font-bold text-lg text-ink-900">
                  Print Cart ({items.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => dispatch(setCartDrawer(false))}
                className="p-2 rounded-lg text-gray-500 hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <div className="text-center py-16">
                  <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <p className="font-semibold text-ink-900">Your print cart is empty</p>
                  <p className="text-sm text-ink-500 mt-1">
                    Configure a custom banner, sign, or card to get started.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      dispatch(setCartDrawer(false));
                      navigate('/products');
                    }}
                    className="mt-5 px-5 py-2.5 bg-brand-600 text-white text-sm font-semibold rounded-lg hover:bg-brand-700 transition"
                  >
                    Browse Print Catalog
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 p-4 rounded-xl border border-gray-200 bg-gray-50/50"
                  >
                    <img
                      src={item.productImage}
                      alt={item.productName}
                      className="w-20 h-20 rounded-lg object-cover bg-white border border-gray-200 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-semibold text-sm text-ink-900 truncate">
                          {item.productName}
                        </h3>
                        <button
                          type="button"
                          onClick={() => dispatch(removeFromCart(item.id))}
                          className="text-gray-400 hover:text-red-600 transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-ink-500 mt-1">
                        {item.sizeLabel} • {item.materialName}
                      </p>
                      {item.finishingNames.length > 0 && (
                        <p className="text-xs text-ink-500 truncate">
                          Finish: {item.finishingNames.join(', ')}
                        </p>
                      )}
                      {item.artwork && (
                        <div className="inline-flex items-center gap-1 mt-1.5 px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[11px] font-medium">
                          <FileCheck2 className="w-3 h-3" /> {item.artwork.fileName}
                        </div>
                      )}
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center border border-gray-200 rounded-md bg-white">
                          <button
                            type="button"
                            onClick={() =>
                              dispatch(updateCartQuantity({ id: item.id, quantity: item.quantity - 1 }))
                            }
                            className="p-1 text-gray-600 hover:bg-gray-100"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 text-xs font-mono font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              dispatch(updateCartQuantity({ id: item.id, quantity: item.quantity + 1 }))
                            }
                            className="p-1 text-gray-600 hover:bg-gray-100"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <span className="font-semibold text-sm text-ink-900">
                          ${item.totalPrice.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-gray-200 p-6 bg-gray-50 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-ink-500">Estimated Subtotal</span>
                  <span className="font-display font-bold text-lg text-ink-900">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      dispatch(setCartDrawer(false));
                      navigate('/cart');
                    }}
                    className="py-2.5 px-4 border border-gray-300 bg-white text-ink-900 text-sm font-semibold rounded-lg hover:bg-gray-100 transition"
                  >
                    View Full Cart
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      dispatch(setCartDrawer(false));
                      navigate('/checkout');
                    }}
                    className="py-2.5 px-4 bg-brand-600 text-white text-sm font-semibold rounded-lg hover:bg-brand-700 transition flex items-center justify-center gap-1.5"
                  >
                    Checkout <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
