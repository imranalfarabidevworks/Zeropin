"use client";

import { useCartStore } from "@/context/cartStore";
import { formatBDT } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingCart, Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function CartDrawer() {
  const { items, isOpen, toggleCart, removeItem, updateQuantity, getTotalPrice } =
    useCartStore();
  const total = getTotalPrice();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleCart}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.aside
            key="drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-sm bg-brand-charcoal border-l border-brand-border flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-brand-border">
              <h2 className="font-bold text-brand-text-primary flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-brand-lime" />
                Your Cart
                {items.length > 0 && (
                  <span className="ml-1 px-2 py-0.5 bg-brand-lime text-brand-black text-xs font-bold rounded-full">
                    {items.length}
                  </span>
                )}
              </h2>
              <button
                onClick={toggleCart}
                className="p-1.5 rounded-lg text-brand-text-secondary hover:text-brand-lime hover:bg-brand-slate transition-all"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center gap-4 py-16">
                  <ShoppingCart className="w-16 h-16 text-brand-muted" />
                  <p className="text-brand-text-secondary font-medium">Your cart is empty</p>
                  <button
                    onClick={toggleCart}
                    className="px-5 py-2.5 bg-brand-lime text-brand-black text-sm font-bold rounded-lg hover:bg-brand-lime-dim transition-colors"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={`${item.productId}-${item.size}`}
                    className="flex gap-3 p-3 bg-brand-slate rounded-xl border border-brand-border"
                  >
                    {/* Image */}
                    <div className="w-16 h-20 rounded-lg overflow-hidden bg-brand-muted shrink-0">
                      <Image
                        src={item.imageUrl}
                        alt={item.title}
                        width={64}
                        height={80}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-brand-text-primary truncate">
                        {item.title}
                      </p>
                      <p className="text-xs text-brand-text-muted mt-0.5">
                        Size:{" "}
                        <span className="text-brand-lime font-medium">{item.size}</span>
                      </p>
                      <p className="text-sm font-bold text-brand-lime mt-1">
                        {formatBDT(item.discountPrice)}
                      </p>
                      {/* Quantity control */}
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() =>
                            updateQuantity(item.productId, item.size, item.quantity - 1)
                          }
                          className="w-6 h-6 rounded bg-brand-muted hover:bg-brand-border flex items-center justify-center text-brand-text-secondary hover:text-brand-lime transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center text-sm font-medium text-brand-text-primary">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.productId, item.size, item.quantity + 1)
                          }
                          className="w-6 h-6 rounded bg-brand-muted hover:bg-brand-border flex items-center justify-center text-brand-text-secondary hover:text-brand-lime transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => removeItem(item.productId, item.size)}
                          className="ml-auto p-1 text-brand-text-muted hover:text-red-400 transition-colors"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-5 py-4 border-t border-brand-border space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-brand-text-secondary text-sm">Subtotal</span>
                  <span className="text-brand-text-primary font-bold">
                    {formatBDT(total)}
                  </span>
                </div>
                <p className="text-xs text-brand-text-muted">
                  Shipping &amp; taxes calculated at checkout
                </p>
                <Link
                  href="/checkout"
                  onClick={toggleCart}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-brand-lime text-brand-black font-bold rounded-xl hover:bg-brand-lime-dim active:scale-98 transition-all duration-200 text-sm"
                >
                  Checkout
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
