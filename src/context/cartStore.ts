"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CartItem, CartState, TShirtSize } from "@/types";

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      // ── Add item (or increment if same product+size already in cart) ────────
      addItem: (newItem) => {
        set((state) => {
          const existing = state.items.find(
            (i) =>
              i.productId === newItem.productId && i.size === newItem.size
          );
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.productId === newItem.productId && i.size === newItem.size
                  ? { ...i, quantity: i.quantity + (newItem.quantity ?? 1) }
                  : i
              ),
            };
          }
          return {
            items: [
              ...state.items,
              { ...newItem, quantity: newItem.quantity ?? 1 },
            ],
          };
        });
      },

      // ── Remove a specific product+size combo ─────────────────────────────
      removeItem: (productId: string, size: TShirtSize) => {
        set((state) => ({
          items: state.items.filter(
            (i) => !(i.productId === productId && i.size === size)
          ),
        }));
      },

      // ── Update quantity ───────────────────────────────────────────────────
      updateQuantity: (productId: string, size: TShirtSize, qty: number) => {
        if (qty < 1) {
          get().removeItem(productId, size);
          return;
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.productId === productId && i.size === size
              ? { ...i, quantity: qty }
              : i
          ),
        }));
      },

      // ── Clear all items ───────────────────────────────────────────────────
      clearCart: () => set({ items: [] }),

      // ── Toggle drawer ─────────────────────────────────────────────────────
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),

      // ── Derived getters ───────────────────────────────────────────────────
      getTotalItems: () =>
        get().items.reduce((sum, item) => sum + item.quantity, 0),

      getTotalPrice: () =>
        get().items.reduce(
          (sum, item) => sum + item.discountPrice * item.quantity,
          0
        ),
    }),
    {
      name: "zeropin-cart",
      // Only persist items — isOpen resets on page load
      partialize: (state) => ({ items: state.items }),
    }
  )
);
