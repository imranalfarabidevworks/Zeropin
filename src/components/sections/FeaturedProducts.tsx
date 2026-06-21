"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import ProductCard from "@/components/product/ProductCard";
import { FEATURED_PRODUCTS } from "@/lib/utils/productData";

export default function FeaturedProducts() {
  return (
    <section id="products" className="bg-brand-black py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Section Header ──────────────────────────────────────────── */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-lime/10 border border-brand-lime/20 mb-4"
          >
            <Sparkles className="w-3.5 h-3.5 text-brand-lime" />
            <span className="text-xs font-semibold text-brand-lime uppercase tracking-widest">
              Featured Collection
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-brand-text-primary tracking-tight"
          >
            Drop Picks
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-3 text-brand-text-secondary max-w-md mx-auto text-sm sm:text-base"
          >
            Handpicked from our latest collection — each tee engineered for people
            who don&apos;t do average.
          </motion.p>
        </div>

        {/* ── Product Grid ─────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {FEATURED_PRODUCTS.map((product, i) => (
            <ProductCard key={product._id} product={product} index={i} />
          ))}
        </div>

        {/* ── "View All" CTA ───────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-14 flex justify-center"
        >
          <Link
            href="/shop"
            className="group relative inline-flex items-center gap-3 px-10 py-4 rounded-2xl border border-brand-lime/30 text-brand-lime font-bold text-sm overflow-hidden hover:border-brand-lime transition-all duration-300"
          >
            {/* Hover fill */}
            <span className="absolute inset-0 bg-brand-lime scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out" />
            <span className="relative group-hover:text-brand-black transition-colors duration-300">
              View All Products
            </span>
            <ArrowRight className="relative w-4 h-4 group-hover:text-brand-black group-hover:translate-x-1 transition-all duration-300" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
