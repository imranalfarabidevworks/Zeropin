"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Package, Truck, CheckCircle2, Clock, XCircle } from "lucide-react";
import AnnouncementBar from "@/components/layout/AnnouncementBar";

type OrderStatus = "pending" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled";

interface MockOrder {
  trackingCode: string;
  status: OrderStatus;
  customer: { name: string };
  items: { title: string; size: string; quantity: number }[];
  finalAmount: number;
  createdAt: string;
  estimatedDelivery: string;
}

const STATUS_STEPS: { key: OrderStatus; label: string; icon: React.ElementType }[] = [
  { key: "pending", label: "Order Placed", icon: Clock },
  { key: "confirmed", label: "Confirmed", icon: CheckCircle2 },
  { key: "processing", label: "Processing", icon: Package },
  { key: "shipped", label: "Shipped", icon: Truck },
  { key: "delivered", label: "Delivered", icon: CheckCircle2 },
];

const STATUS_ORDER: OrderStatus[] = ["pending", "confirmed", "processing", "shipped", "delivered"];

// Mock data for demo
const MOCK_ORDERS: Record<string, MockOrder> = {
  "ZRP-M3HW2K-AB12": {
    trackingCode: "ZRP-M3HW2K-AB12",
    status: "shipped",
    customer: { name: "Rafiul Islam" },
    items: [{ title: "Void Black Essential", size: "L", quantity: 2 }],
    finalAmount: 1698,
    createdAt: "2025-07-10",
    estimatedDelivery: "2025-07-13",
  },
  "ZRP-DEMO01-TEST": {
    trackingCode: "ZRP-DEMO01-TEST",
    status: "delivered",
    customer: { name: "Nadia Chowdhury" },
    items: [{ title: "Phantom Slate Oversized", size: "XL", quantity: 1 }],
    finalAmount: 999,
    createdAt: "2025-07-05",
    estimatedDelivery: "2025-07-08",
  },
};

export default function TrackOrderPage() {
  const [code, setCode] = useState("");
  const [order, setOrder] = useState<MockOrder | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    setLoading(true);
    setError("");
    setOrder(null);
    await new Promise((r) => setTimeout(r, 900));

    const found = MOCK_ORDERS[code.trim().toUpperCase()];
    if (found) {
      setOrder(found);
    } else {
      setError("No order found with that tracking code. Please double-check and try again.");
    }
    setLoading(false);
  };

  const currentStep = order ? STATUS_ORDER.indexOf(order.status) : -1;

  return (
    <>
      <AnnouncementBar />
      <div className="min-h-screen bg-brand-black pt-16 pb-24">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">

          {/* Header */}
          <div className="text-center py-12">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-lime/10 border border-brand-lime/20 mb-4">
              <Package className="w-3.5 h-3.5 text-brand-lime" />
              <span className="text-xs font-semibold text-brand-lime uppercase tracking-widest">
                Order Tracking
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-brand-text-primary mb-3">
              Track Your Order
            </h1>
            <p className="text-brand-text-secondary text-sm">
              Enter your Zeropin tracking code to get real-time updates.
            </p>
          </div>

          {/* Search form */}
          <form onSubmit={handleTrack} className="flex gap-3 mb-8">
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="e.g. ZRP-M3HW2K-AB12"
              className="flex-1 px-4 py-3.5 rounded-xl bg-brand-slate border border-brand-border text-brand-text-primary placeholder:text-brand-text-muted text-sm focus:outline-none focus:border-brand-lime/50 focus:ring-1 focus:ring-brand-lime/30 transition-all"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-3.5 bg-brand-lime text-brand-black font-bold rounded-xl hover:bg-brand-lime-dim active:scale-95 disabled:opacity-70 transition-all duration-200 flex items-center gap-2 text-sm"
            >
              {loading ? (
                <span className="w-4 h-4 border-2 border-brand-black/30 border-t-brand-black rounded-full animate-spin" />
              ) : (
                <Search className="w-4 h-4" />
              )}
              Track
            </button>
          </form>

          {/* Demo hint */}
          <p className="text-xs text-brand-text-muted text-center mb-8">
            Try demo codes:{" "}
            <button onClick={() => setCode("ZRP-M3HW2K-AB12")} className="text-brand-lime hover:underline">
              ZRP-M3HW2K-AB12
            </button>{" "}
            or{" "}
            <button onClick={() => setCode("ZRP-DEMO01-TEST")} className="text-brand-lime hover:underline">
              ZRP-DEMO01-TEST
            </button>
          </p>

          <AnimatePresence mode="wait">
            {/* Error */}
            {error && (
              <motion.div
                key="error"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="flex items-start gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm"
              >
                <XCircle className="w-4 h-4 mt-0.5 shrink-0" />
                {error}
              </motion.div>
            )}

            {/* Order result */}
            {order && (
              <motion.div
                key="order"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="rounded-2xl bg-brand-card border border-brand-border overflow-hidden"
              >
                {/* Order header */}
                <div className="px-6 py-5 border-b border-brand-border bg-brand-slate/50">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs text-brand-text-muted uppercase tracking-widest mb-1">
                        Tracking Code
                      </p>
                      <p className="font-mono font-bold text-brand-lime text-lg">
                        {order.trackingCode}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide
                      ${order.status === "delivered"
                        ? "bg-green-500/15 text-green-400 border border-green-500/25"
                        : order.status === "cancelled"
                        ? "bg-red-500/15 text-red-400 border border-red-500/25"
                        : "bg-brand-lime/10 text-brand-lime border border-brand-lime/25"
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-xs text-brand-text-muted">
                    <span>Customer: <span className="text-brand-text-secondary">{order.customer.name}</span></span>
                    <span>Ordered: <span className="text-brand-text-secondary">{order.createdAt}</span></span>
                    <span>Est. Delivery: <span className="text-brand-lime">{order.estimatedDelivery}</span></span>
                  </div>
                </div>

                {/* Progress stepper */}
                <div className="px-6 py-6">
                  <div className="relative flex items-start justify-between">
                    {/* Connecting line */}
                    <div className="absolute top-4 left-4 right-4 h-0.5 bg-brand-border" />
                    <div
                      className="absolute top-4 left-4 h-0.5 bg-brand-lime transition-all duration-700"
                      style={{ width: `${(currentStep / (STATUS_STEPS.length - 1)) * 100}%` }}
                    />

                    {STATUS_STEPS.map(({ key, label, icon: Icon }, idx) => {
                      const done = idx <= currentStep;
                      return (
                        <div key={key} className="relative flex flex-col items-center gap-2 z-10">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300
                            ${done
                              ? "bg-brand-lime border-brand-lime text-brand-black"
                              : "bg-brand-card border-brand-border text-brand-text-muted"
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5" />
                          </div>
                          <span className={`text-[10px] font-medium text-center max-w-[52px] leading-tight
                            ${done ? "text-brand-lime" : "text-brand-text-muted"}`}
                          >
                            {label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Items */}
                <div className="px-6 pb-6 border-t border-brand-border pt-5">
                  <p className="text-xs text-brand-text-muted uppercase tracking-widest mb-3">Items</p>
                  {order.items.map((item, i) => (
                    <div key={i} className="flex items-center justify-between text-sm py-1.5">
                      <span className="text-brand-text-secondary">
                        {item.title} — <span className="text-brand-lime">Size {item.size}</span>
                      </span>
                      <span className="text-brand-text-muted">×{item.quantity}</span>
                    </div>
                  ))}
                  <div className="mt-3 pt-3 border-t border-brand-border flex justify-between text-sm font-bold">
                    <span className="text-brand-text-secondary">Total Paid</span>
                    <span className="text-brand-lime">৳{order.finalAmount.toLocaleString()}</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}
