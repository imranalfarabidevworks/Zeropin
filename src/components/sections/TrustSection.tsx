"use client";

import { motion } from "framer-motion";
import {
  Truck,
  ShieldCheck,
  RefreshCcw,
  Headphones,
  Lock,
} from "lucide-react";

const BADGES = [
  {
    icon: Truck,
    title: "Free Delivery",
    sub: "Across all 64 districts of Bangladesh",
  },
  {
    icon: ShieldCheck,
    title: "Secure Checkout",
    sub: "SSL encrypted payment processing",
  },
  {
    icon: RefreshCcw,
    title: "Easy Returns",
    sub: "7-day hassle-free exchange policy",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    sub: "WhatsApp & call support always on",
  },
];

export default function TrustSection() {
  return (
    <section className="bg-brand-charcoal border-y border-brand-border py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Section Label ───────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-lime/10 border border-brand-lime/20 mb-4">
            <Lock className="w-3.5 h-3.5 text-brand-lime" />
            <span className="text-xs font-semibold text-brand-lime uppercase tracking-widest">
              Secure Payment &amp; Fast Delivery
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-brand-text-primary">
            Shop With Confidence
          </h2>
        </motion.div>

        {/* ── Trust Badges Grid ───────────────────────────────────────── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {BADGES.map(({ icon: Icon, title, sub }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center text-center p-5 rounded-2xl bg-brand-slate border border-brand-border hover:border-brand-lime/20 transition-colors duration-200"
            >
              <div className="w-12 h-12 rounded-xl bg-brand-lime/10 flex items-center justify-center mb-3 border border-brand-lime/20">
                <Icon className="w-5 h-5 text-brand-lime" />
              </div>
              <p className="text-sm font-bold text-brand-text-primary">{title}</p>
              <p className="text-xs text-brand-text-muted mt-1 leading-snug">{sub}</p>
            </motion.div>
          ))}
        </div>

        {/* ── Payment Methods ─────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative overflow-hidden rounded-2xl border border-brand-border bg-gradient-to-br from-brand-slate to-brand-card p-8"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-lime/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative">
            <p className="text-xs text-brand-text-muted uppercase tracking-widest font-semibold mb-6 text-center">
              Accepted Payment Methods
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">

              {/* bKash */}
              <div className="flex items-center gap-3 px-5 py-3 bg-brand-black/60 rounded-xl border border-brand-border">
                <div className="w-8 h-8 rounded-lg bg-[#E2136E] flex items-center justify-center shrink-0">
                  <span className="text-white font-black text-xs">b</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-brand-text-primary">bKash</p>
                  <p className="text-[10px] text-brand-text-muted">Mobile Banking</p>
                </div>
              </div>

              {/* Nagad */}
              <div className="flex items-center gap-3 px-5 py-3 bg-brand-black/60 rounded-xl border border-brand-border">
                <div className="w-8 h-8 rounded-lg bg-[#F4821F] flex items-center justify-center shrink-0">
                  <span className="text-white font-black text-xs">N</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-brand-text-primary">Nagad</p>
                  <p className="text-[10px] text-brand-text-muted">Mobile Banking</p>
                </div>
              </div>

              {/* Rocket */}
              <div className="flex items-center gap-3 px-5 py-3 bg-brand-black/60 rounded-xl border border-brand-border">
                <div className="w-8 h-8 rounded-lg bg-[#8B1C8B] flex items-center justify-center shrink-0">
                  <span className="text-white font-black text-xs">R</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-brand-text-primary">Rocket</p>
                  <p className="text-[10px] text-brand-text-muted">DBBL MFS</p>
                </div>
              </div>

              {/* COD */}
              <div className="flex items-center gap-3 px-5 py-3 bg-brand-black/60 rounded-xl border border-brand-lime/25">
                <div className="w-8 h-8 rounded-lg bg-brand-lime/15 border border-brand-lime/30 flex items-center justify-center shrink-0">
                  <Truck className="w-4 h-4 text-brand-lime" />
                </div>
                <div>
                  <p className="text-sm font-bold text-brand-lime">Cash on Delivery</p>
                  <p className="text-[10px] text-brand-text-muted">Pay when you receive</p>
                </div>
              </div>
            </div>

            <p className="mt-6 text-center text-xs text-brand-text-muted">
              🔒 Your payment information is 100% secure and encrypted
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
