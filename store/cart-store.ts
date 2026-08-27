'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '@/lib/products';

export type CartItem = Product & { quantity: number; selectedSize?: string };

type CartState = {
  items: CartItem[];
  addItem: (product: Product, size?: string) => void;
  removeItem: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product, size) => {
        const existing = get().items.find((item) => item.id === product.id && item.selectedSize === size);
        if (existing) {
          set({
            items: get().items.map((item) =>
              item.id === product.id && item.selectedSize === size
                ? { ...item, quantity: item.quantity + 1 }
                : item,
            ),
          });
          return;
        }
        set({ items: [...get().items, { ...product, quantity: 1, selectedSize: size }] });
      },
      removeItem: (id) => {
        set({ items: get().items.filter((item) => item.id !== id) });
      },
      updateQuantity: (id, quantity) => {
        if (quantity < 1) return;
        set({ items: get().items.map((item) => (item.id === id ? { ...item, quantity } : item)) });
      },
      clearCart: () => set({ items: [] }),
    }),
    {
      name: 'rara-customize-cart',
      partialize: (state) => ({ items: state.items }),
      merge: (persistedState, currentState) => ({
        ...(currentState as CartState),
        ...(persistedState as Partial<CartState>),
      }),
    },
  ),
);

