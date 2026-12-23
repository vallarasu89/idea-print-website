import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { User } from '../types';

interface AuthState {
  user: User | null;
  token: string | null;
  wishlistIds: string[];
}

const loadUser = (): User | null => {
  try {
    const raw = localStorage.getItem('idea_print_user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const loadWishlist = (): string[] => {
  try {
    const raw = localStorage.getItem('idea_print_wishlist');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const initialState: AuthState = {
  user: loadUser(),
  token: localStorage.getItem('idea_print_token'),
  wishlistIds: loadWishlist(),
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials(state, action: PayloadAction<{ user: User; accessToken: string }>) {
      state.user = action.payload.user;
      state.token = action.payload.accessToken;
      localStorage.setItem('idea_print_user', JSON.stringify(action.payload.user));
      localStorage.setItem('idea_print_token', action.payload.accessToken);
    },
    logout(state) {
      state.user = null;
      state.token = null;
      localStorage.removeItem('idea_print_user');
      localStorage.removeItem('idea_print_token');
    },
    toggleWishlist(state, action: PayloadAction<string>) {
      const id = action.payload;
      if (state.wishlistIds.includes(id)) {
        state.wishlistIds = state.wishlistIds.filter((w) => w !== id);
      } else {
        state.wishlistIds.push(id);
      }
      localStorage.setItem('idea_print_wishlist', JSON.stringify(state.wishlistIds));
    },
  },
});

export const { setCredentials, logout, toggleWishlist } = authSlice.actions;
export default authSlice.reducer;
