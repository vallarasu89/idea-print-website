import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { CartItem } from '../types';

interface CartState {
  items: CartItem[];
  drawerOpen: boolean;
  couponCode: string | null;
  discountAmount: number;
}

const loadInitialCart = (): CartItem[] => {
  try {
    const raw = localStorage.getItem('idea_print_cart');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const initialState: CartState = {
  items: loadInitialCart(),
  drawerOpen: false,
  couponCode: null,
  discountAmount: 0,
};

const persist = (items: CartItem[]) => {
  try {
    localStorage.setItem('idea_print_cart', JSON.stringify(items));
  } catch {
    // ignore storage errors
  }
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<CartItem>) {
      state.items.push(action.payload);
      state.drawerOpen = true;
      persist(state.items);
    },
    removeFromCart(state, action: PayloadAction<string>) {
      state.items = state.items.filter((i) => i.id !== action.payload);
      persist(state.items);
    },
    updateCartQuantity(state, action: PayloadAction<{ id: string; quantity: number }>) {
      const item = state.items.find((i) => i.id === action.payload.id);
      if (item && action.payload.quantity >= 1) {
        item.quantity = action.payload.quantity;
        item.totalPrice = Number((item.unitPrice * item.quantity).toFixed(2));
        persist(state.items);
      }
    },
    setCartDrawer(state, action: PayloadAction<boolean>) {
      state.drawerOpen = action.payload;
    },
    applyCoupon(state, action: PayloadAction<{ code: string; discountAmount: number }>) {
      state.couponCode = action.payload.code;
      state.discountAmount = action.payload.discountAmount;
    },
    clearCoupon(state) {
      state.couponCode = null;
      state.discountAmount = 0;
    },
    clearCart(state) {
      state.items = [];
      state.couponCode = null;
      state.discountAmount = 0;
      persist([]);
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  updateCartQuantity,
  setCartDrawer,
  applyCoupon,
  clearCoupon,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
