"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Star, ShieldCheck, Truck } from "lucide-react";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

const TRUST_PILLS = [
  { icon: Star, text: "4.9★ from 500+ reviews" },
  { icon: ShieldCheck, text: "100% Authentic Cotton" },
  { icon: Truck, text: "Free Shipping Nationwide" },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-brand-black pt-4">
      {/* ── Ambient gradient blobs ───────────────────────────────────── */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-brand-lime/5 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-brand-lime/4 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-brand-lime/2 blur-3xl" />
      </div>

      {/* Fine grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#C8FF00 1px, transparent 1px), linear-gradient(90deg, #C8FF00 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center py-24 lg:py-32">

          {/* ── Left: Copy ──────────────────────────────────────────────── */}
          <div>
            {/* Eyebrow */}
            <motion.div {...fadeUp(0.1)} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-lime/10 border border-brand-lime/20 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-lime animate-pulse" />
              <span className="text-xs font-semibold text-brand-lime uppercase tracking-widest">
                New Drop — Summer &apos;25
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              {...fadeUp(0.2)}
              className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[0.92] tracking-tight text-brand-text-primary"
            >
              WEAR THE{" "}
              <span className="relative">
                <span className="text-brand-lime">EDGE.</span>
                <span className="absolute -bottom-1 left-0 right-0 h-[3px] bg-brand-lime/40 rounded-full" />
              </span>
              <br />
              <span className="text-brand-text-secondary">OWN THE</span>
              <br />
              STREET.
            </motion.h1>

            {/* Sub-copy */}
            <motion.p
              {...fadeUp(0.35)}
              className="mt-6 text-base sm:text-lg text-brand-text-secondary leading-relaxed max-w-md"
            >
              Every Zeropin tee is cut from{" "}
              <span className="text-brand-text-primary font-semibold">
                180+ GSM Pure Combed Cotton
              </span>
              , enzyme-washed for skin-soft feel from day one — built to outlast a hundred washes without losing its shape or soul.
            </motion.p>

            {/* CTAs */}
            <motion.div {...fadeUp(0.45)} className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/shop"
                className="group inline-flex items-center gap-2 px-7 py-3.5 bg-brand-lime text-brand-black font-bold rounded-xl hover:bg-brand-lime-dim active:scale-95 transition-all duration-200 text-sm shadow-lg shadow-brand-lime/20"
              >
                Shop the Drop
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#products"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-brand-slate text-brand-text-primary font-semibold rounded-xl border border-brand-border hover:border-brand-lime/30 hover:text-brand-lime transition-all duration-200 text-sm"
              >
                View Featured
              </Link>
            </motion.div>

            {/* Trust pills */}
            <motion.div {...fadeUp(0.55)} className="mt-10 flex flex-wrap gap-3">
              {TRUST_PILLS.map(({ icon: Icon, text }) => (
                <span
                  key={text}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-brand-slate border border-brand-border rounded-full text-xs text-brand-text-secondary"
                >
                  <Icon className="w-3.5 h-3.5 text-brand-lime" />
                  {text}
                </span>
              ))}
            </motion.div>
          </div>

          {/* ── Right: Product Visual ────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Glow ring */}
            <div className="absolute inset-0 rounded-3xl bg-brand-lime/10 blur-2xl scale-90 animate-glow" />

            <div className="relative rounded-3xl overflow-hidden border border-brand-lime/15 bg-brand-slate shadow-2xl shadow-black/60 aspect-[4/5]">
              <Image
                src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=85"
                alt="Zeropin premium T-shirt hero shot"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
              {/* Gradient overlay at bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black/70 via-transparent to-transparent" />

              {/* Floating badge bottom-left */}
              <div className="absolute bottom-5 left-5 px-4 py-2.5 bg-brand-black/80 backdrop-blur-xl border border-brand-lime/30 rounded-xl">
                <p className="text-xs text-brand-text-muted uppercase tracking-widest">Fabric</p>
                <p className="text-sm font-bold text-brand-lime mt-0.5">180 GSM Combed Cotton</p>
              </div>

              {/* Floating badge top-right */}
              <div className="absolute top-5 right-5 px-3 py-2 bg-brand-lime rounded-xl text-brand-black text-center">
                <p className="text-[10px] font-semibold uppercase tracking-widest">Limited</p>
                <p className="text-lg font-black leading-none">DROP</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
