"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ShoppingBag, Truck, ArrowRight, Loader2 } from "lucide-react";
import { useCartStore } from "@/context/cartStore";
import { formatBDT } from "@/lib/utils";
import { CheckoutPayload, PaymentMethod } from "@/types";
import { cn } from "@/lib/utils";

const DISTRICTS = [
  "Dhaka", "Chittagong", "Sylhet", "Rajshahi", "Khulna",
  "Barishal", "Mymensingh", "Rangpur", "Comilla", "Narayanganj",
];

const PAYMENT_OPTIONS: { value: PaymentMethod; label: string; color: string; desc: string }[] = [
  { value: "cod", label: "Cash on Delivery", color: "#C8FF00", desc: "Pay when your order arrives" },
  { value: "bkash", label: "bKash", color: "#E2136E", desc: "Pay via bKash mobile banking" },
  { value: "nagad", label: "Nagad", color: "#F4821F", desc: "Pay via Nagad mobile banking" },
];

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getTotalPrice, clearCart } = useCartStore();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const subtotal = getTotalPrice();
  const shippingFee = subtotal >= 999 ? 0 : 80;
  const finalAmount = subtotal + shippingFee;

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    district: "",
    notes: "",
  });

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    setLoading(true);
    setError("");

    const payload: CheckoutPayload = {
      customer: {
        name: form.name,
        phone: form.phone,
        email: form.email || undefined,
        address: form.address,
        city: form.city,
        district: form.district,
      },
      items,
      paymentMethod,
      totalAmount: subtotal,
      discountAmount: 0,
      shippingFee,
      finalAmount,
      notes: form.notes || undefined,
    };

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!data.success) {
        setError(data.error ?? "Checkout failed. Please try again.");
        return;
      }

      if (data.data.redirectUrl) {
        // Gateway redirect (bKash / Nagad)
        window.location.href = data.data.redirectUrl;
        return;
      }

      // COD — go to success page
      clearCart();
      router.push(`/checkout/result?status=success&tracking=${data.data.trackingCode}`);
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl bg-brand-slate border border-brand-border text-brand-text-primary placeholder:text-brand-text-muted text-sm focus:outline-none focus:border-brand-lime/50 focus:ring-1 focus:ring-brand-lime/30 transition-all";
  const labelClass = "block text-xs font-semibold text-brand-text-muted uppercase tracking-widest mb-1.5";

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-brand-black flex items-center justify-center text-center px-4 pt-24">
        <div>
          <ShoppingBag className="w-16 h-16 text-brand-muted mx-auto mb-4" />
          <h2 className="text-2xl font-black text-brand-text-primary mb-2">Your cart is empty</h2>
          <p className="text-brand-text-secondary mb-6">Add some items before checking out.</p>
          <a href="/shop" className="px-6 py-3 bg-brand-lime text-brand-black font-bold rounded-xl text-sm hover:bg-brand-lime-dim transition-colors">
            Shop Now
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-black pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl sm:text-4xl font-black text-brand-text-primary mb-8">Checkout</h1>

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-[1fr_380px] gap-8">

            {/* ── Left column ───────────────────────────────────────── */}
            <div className="space-y-6">

              {/* Customer info */}
              <div className="p-6 rounded-2xl bg-brand-card border border-brand-border">
                <h2 className="text-base font-bold text-brand-text-primary mb-5">Delivery Information</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Full Name *</label>
                    <input required value={form.name} onChange={set("name")} placeholder="Rafiul Islam" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Phone *</label>
                    <input required value={form.phone} onChange={set("phone")} placeholder="01700000000" type="tel" className={inputClass} />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Email (optional)</label>
                    <input value={form.email} onChange={set("email")} placeholder="you@email.com" type="email" className={inputClass} />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Full Address *</label>
                    <input required value={form.address} onChange={set("address")} placeholder="House #, Road #, Area" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>City *</label>
                    <input required value={form.city} onChange={set("city")} placeholder="Dhaka" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>District *</label>
                    <select required value={form.district} onChange={set("district")} className={inputClass}>
                      <option value="">Select District</option>
                      {DISTRICTS.map((d) => <option key={d}>{d}</option>)}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Order Notes (optional)</label>
                    <textarea value={form.notes} onChange={set("notes")} rows={2} placeholder="Any special instructions…" className={cn(inputClass, "resize-none")} />
                  </div>
                </div>
              </div>

              {/* Payment method */}
              <div className="p-6 rounded-2xl bg-brand-card border border-brand-border">
                <h2 className="text-base font-bold text-brand-text-primary mb-5">Payment Method</h2>
                <div className="space-y-3">
                  {PAYMENT_OPTIONS.map((opt) => (
                    <label
                      key={opt.value}
                      className={cn(
                        "flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all duration-200",
                        paymentMethod === opt.value
                          ? "border-brand-lime/50 bg-brand-lime/5"
                          : "border-brand-border hover:border-brand-muted"
                      )}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={opt.value}
                        checked={paymentMethod === opt.value}
                        onChange={() => setPaymentMethod(opt.value)}
                        className="sr-only"
                      />
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-white text-sm font-black"
                        style={{ backgroundColor: opt.color, color: opt.value === "cod" ? "#000" : "#fff" }}
                      >
                        {opt.value === "cod" ? <Truck className="w-4 h-4" /> : opt.label[0]}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-brand-text-primary">{opt.label}</p>
                        <p className="text-xs text-brand-text-muted">{opt.desc}</p>
                      </div>
                      <div className={cn(
                        "w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all",
                        paymentMethod === opt.value ? "border-brand-lime" : "border-brand-muted"
                      )}>
                        {paymentMethod === opt.value && (
                          <div className="w-2 h-2 rounded-full bg-brand-lime" />
                        )}
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* ── Right column: Order summary ─────────────────────── */}
            <div className="lg:sticky lg:top-24 h-fit">
              <div className="p-6 rounded-2xl bg-brand-card border border-brand-border">
                <h2 className="text-base font-bold text-brand-text-primary mb-5">Order Summary</h2>
                <div className="space-y-3 mb-5">
                  {items.map((item) => (
                    <div key={`${item.productId}-${item.size}`} className="flex justify-between text-sm gap-3">
                      <span className="text-brand-text-secondary line-clamp-1 flex-1">
                        {item.title}{" "}
                        <span className="text-brand-lime text-xs">({item.size})</span>{" "}
                        ×{item.quantity}
                      </span>
                      <span className="text-brand-text-primary font-medium shrink-0">
                        {formatBDT(item.discountPrice * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 pt-4 border-t border-brand-border text-sm">
                  <div className="flex justify-between text-brand-text-secondary">
                    <span>Subtotal</span>
                    <span>{formatBDT(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-brand-text-secondary">
                    <span>Shipping</span>
                    <span className={shippingFee === 0 ? "text-green-400 font-medium" : ""}>
                      {shippingFee === 0 ? "FREE" : formatBDT(shippingFee)}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-black text-brand-text-primary pt-2 border-t border-brand-border">
                    <span>Total</span>
                    <span className="text-brand-lime">{formatBDT(finalAmount)}</span>
                  </div>
                </div>

                {shippingFee > 0 && (
                  <p className="mt-3 text-xs text-brand-text-muted">
                    Add {formatBDT(999 - subtotal)} more for free shipping
                  </p>
                )}

                {error && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-4 text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2"
                  >
                    {error}
                  </motion.p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="mt-5 w-full flex items-center justify-center gap-2 py-3.5 bg-brand-lime text-brand-black font-bold rounded-xl hover:bg-brand-lime-dim active:scale-95 disabled:opacity-70 transition-all duration-200 text-sm"
                >
                  {loading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <ArrowRight className="w-4 h-4" />
                  )}
                  {loading
                    ? "Processing…"
                    : paymentMethod === "cod"
                    ? "Place Order (COD)"
                    : `Pay with ${paymentMethod === "bkash" ? "bKash" : "Nagad"}`}
                </button>

                <p className="mt-3 text-center text-xs text-brand-text-muted">
                  🔒 Secure & Encrypted Checkout
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
