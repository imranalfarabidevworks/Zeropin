"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import ProductCard from "@/components/product/ProductCard";
import { FEATURED_PRODUCTS } from "@/lib/utils/productData";
import { TShirtSize } from "@/types";
import { cn } from "@/lib/utils";

const ALL_SIZES: TShirtSize[] = ["S", "M", "L", "XL", "XXL"];
const SORT_OPTIONS = [
  { label: "Newest First", value: "newest" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Most Popular", value: "rating" },
];

// In production this comes from the API/DB — here we triple up for demo purposes
const ALL_PRODUCTS = [...FEATURED_PRODUCTS, ...FEATURED_PRODUCTS, ...FEATURED_PRODUCTS].map(
  (p, i) => ({ ...p, _id: `${p._id}_${i}` })
);

export default function ShopPage() {
  const [selectedSizes, setSelectedSizes] = useState<TShirtSize[]>([]);
  const [sortBy, setSortBy] = useState("newest");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const toggleSize = (size: TShirtSize) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const filtered = useMemo(() => {
    let items = [...ALL_PRODUCTS];
    if (selectedSizes.length > 0) {
      items = items.filter((p) => selectedSizes.some((s) => p.sizes.includes(s)));
    }
    switch (sortBy) {
      case "price-asc":
        items.sort((a, b) => a.discountPrice - b.discountPrice);
        break;
      case "price-desc":
        items.sort((a, b) => b.discountPrice - a.discountPrice);
        break;
      case "rating":
        items.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }
    return items;
  }, [selectedSizes, sortBy]);

  return (
    <>
      <AnnouncementBar />
      <div className="min-h-screen bg-brand-black pt-8 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Page header */}
          <div className="py-10 border-b border-brand-border mb-8">
            <h1 className="text-4xl sm:text-5xl font-black text-brand-text-primary tracking-tight">
              All Products
            </h1>
            <p className="mt-2 text-brand-text-secondary text-sm">
              {filtered.length} styles — 180+ GSM pure combed cotton
            </p>
          </div>

          {/* Toolbar */}
          <div className="flex items-center justify-between gap-3 mb-8">
            {/* Filter toggle (mobile) */}
            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-slate border border-brand-border text-brand-text-secondary hover:text-brand-lime hover:border-brand-lime/30 text-sm font-medium transition-all"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
              {selectedSizes.length > 0 && (
                <span className="w-4 h-4 rounded-full bg-brand-lime text-brand-black text-[10px] font-black flex items-center justify-center">
                  {selectedSizes.length}
                </span>
              )}
            </button>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 rounded-xl bg-brand-slate border border-brand-border text-brand-text-secondary text-sm focus:outline-none focus:border-brand-lime/40 transition-colors"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>

          {/* Size filter chips */}
          {filtersOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-8 p-4 rounded-2xl bg-brand-slate border border-brand-border"
            >
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-semibold text-brand-text-muted uppercase tracking-widest">
                  Size
                </p>
                {selectedSizes.length > 0 && (
                  <button
                    onClick={() => setSelectedSizes([])}
                    className="flex items-center gap-1 text-xs text-brand-text-muted hover:text-brand-lime transition-colors"
                  >
                    <X className="w-3 h-3" /> Clear
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {ALL_SIZES.map((size) => (
                  <button
                    key={size}
                    onClick={() => toggleSize(size)}
                    className={cn(
                      "px-3 py-1.5 rounded-lg text-sm font-semibold border transition-all",
                      selectedSizes.includes(size)
                        ? "bg-brand-lime text-brand-black border-brand-lime"
                        : "bg-brand-card text-brand-text-secondary border-brand-border hover:border-brand-lime/40"
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="py-24 text-center text-brand-text-muted">
              No products match your filters.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((product, i) => (
                <ProductCard key={product._id} product={product as never} index={i % 4} />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
