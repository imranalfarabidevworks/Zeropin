"use client";

import { useState } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ShoppingCart,
  ArrowLeft,
  Truck,
  ShieldCheck,
  RefreshCcw,
  ChevronRight,
} from "lucide-react";
import { useCartStore } from "@/context/cartStore";
import { FEATURED_PRODUCTS } from "@/lib/utils/productData";
import { TShirtSize } from "@/types";
import { cn, formatBDT, discountPercent } from "@/lib/utils";
import StarRating from "@/components/ui/StarRating";

interface PageProps {
  params: { slug: string };
}

// In production this would be a server component fetching from MongoDB.
// For demo purposes we resolve from static seed data.
function getProduct(slug: string) {
  return FEATURED_PRODUCTS.find((p) => p.slug === slug) ?? null;
}

const CARE_ICONS: Record<string, string> = {
  "Machine wash cold": "🧺",
  "Do not bleach": "🚫",
  "Tumble dry low": "♨️",
  "Iron on low heat": "👕",
  "Hang dry": "🌬️",
};

export default function ProductPage({ params }: PageProps) {
  const product = getProduct(params.slug);
  if (!product) notFound();

  const [selectedSize, setSelectedSize] = useState<TShirtSize | null>(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const { addItem, toggleCart } = useCartStore();

  const pct = discountPercent(product.price, product.discountPrice);

  const handleAddToCart = () => {
    if (!selectedSize) return;
    addItem({
      productId: product._id,
      title: product.title,
      price: product.price,
      discountPrice: product.discountPrice,
      imageUrl: product.images[0]?.url ?? "",
      size: selectedSize,
      quantity: qty,
      slug: product.slug,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    if (!selectedSize) return;
    addItem({
      productId: product._id,
      title: product.title,
      price: product.price,
      discountPrice: product.discountPrice,
      imageUrl: product.images[0]?.url ?? "",
      size: selectedSize,
      quantity: qty,
      slug: product.slug,
    });
    toggleCart();
  };

  return (
    <div className="min-h-screen bg-brand-black pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-brand-text-muted mb-8">
          <Link href="/" className="hover:text-brand-lime transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href="/shop" className="hover:text-brand-lime transition-colors">Shop</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-brand-text-secondary">{product.title}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">

          {/* ── Image gallery ─────────────────────────────────────────── */}
          <div className="space-y-3">
            {/* Main image */}
            <motion.div
              key={activeImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-brand-slate border border-brand-border"
            >
              <Image
                src={product.images[activeImage]?.url ?? product.images[0]?.url}
                alt={product.images[activeImage]?.alt ?? product.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
              {pct > 0 && (
                <div className="absolute top-4 left-4 px-2.5 py-1 bg-brand-lime text-brand-black text-xs font-black rounded-lg">
                  -{pct}% OFF
                </div>
              )}
            </motion.div>

            {/* Thumbnail strip (if multiple images) */}
            {product.images.length > 1 && (
              <div className="flex gap-2">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={cn(
                      "relative w-16 h-20 rounded-lg overflow-hidden border-2 transition-all shrink-0",
                      i === activeImage
                        ? "border-brand-lime"
                        : "border-brand-border hover:border-brand-muted"
                    )}
                  >
                    <Image src={img.url} alt={img.alt} fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ── Product info ──────────────────────────────────────────── */}
          <div className="flex flex-col gap-6">

            {/* Back link */}
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 text-xs text-brand-text-muted hover:text-brand-lime transition-colors w-fit"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Shop
            </Link>

            {/* Title & rating */}
            <div>
              <h1 className="text-3xl sm:text-4xl font-black text-brand-text-primary leading-tight">
                {product.title}
              </h1>
              <div className="mt-2.5 flex items-center gap-3 flex-wrap">
                <StarRating rating={product.rating} reviewCount={product.reviewCount} />
                <span className="text-xs text-brand-text-muted">·</span>
                <span className="text-xs px-2 py-0.5 bg-brand-lime/10 border border-brand-lime/20 rounded-full text-brand-lime font-medium">
                  {product.fabricGSM} GSM
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-brand-lime">
                {formatBDT(product.discountPrice)}
              </span>
              {product.price !== product.discountPrice && (
                <span className="text-lg text-brand-text-muted line-through">
                  {formatBDT(product.price)}
                </span>
              )}
              {pct > 0 && (
                <span className="text-sm font-bold text-green-400">Save {pct}%</span>
              )}
            </div>

            {/* Description */}
            <p className="text-sm text-brand-text-secondary leading-relaxed">
              {product.description}
            </p>

            {/* Size selector */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <p className="text-xs font-semibold text-brand-text-muted uppercase tracking-widest">
                  Select Size
                </p>
                <button className="text-xs text-brand-lime hover:underline">Size Guide</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {(["S", "M", "L", "XL", "XXL"] as TShirtSize[]).map((size) => {
                  const available = product.sizes.includes(size);
                  return (
                    <button
                      key={size}
                      onClick={() => available && setSelectedSize(size === selectedSize ? null : size)}
                      disabled={!available}
                      className={cn(
                        "px-4 py-2 rounded-xl text-sm font-semibold border transition-all duration-150",
                        !available
                          ? "bg-brand-card text-brand-text-muted border-brand-border opacity-40 cursor-not-allowed line-through"
                          : selectedSize === size
                          ? "bg-brand-lime text-brand-black border-brand-lime shadow-md shadow-brand-lime/20"
                          : "bg-brand-slate text-brand-text-secondary border-brand-border hover:border-brand-lime/40 hover:text-brand-lime"
                      )}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
              {!selectedSize && (
                <p className="mt-2 text-xs text-brand-text-muted">Please select a size to continue</p>
              )}
            </div>

            {/* Quantity */}
            <div>
              <p className="text-xs font-semibold text-brand-text-muted uppercase tracking-widest mb-2.5">
                Quantity
              </p>
              <div className="inline-flex items-center gap-3 px-3 py-2 rounded-xl bg-brand-slate border border-brand-border">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-7 h-7 rounded-lg bg-brand-card hover:bg-brand-muted flex items-center justify-center text-brand-text-secondary hover:text-brand-lime transition-all text-lg font-bold"
                >
                  −
                </button>
                <span className="w-8 text-center font-bold text-brand-text-primary">{qty}</span>
                <button
                  onClick={() => setQty((q) => Math.min(10, q + 1))}
                  className="w-7 h-7 rounded-lg bg-brand-card hover:bg-brand-muted flex items-center justify-center text-brand-text-secondary hover:text-brand-lime transition-all text-lg font-bold"
                >
                  +
                </button>
              </div>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleAddToCart}
                disabled={!selectedSize}
                className={cn(
                  "flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-bold border transition-all duration-200",
                  selectedSize
                    ? added
                      ? "bg-green-500/15 text-green-400 border-green-500/30"
                      : "bg-brand-slate text-brand-text-primary border-brand-border hover:border-brand-lime/40 hover:text-brand-lime active:scale-95"
                    : "bg-brand-card text-brand-text-muted border-brand-border cursor-not-allowed opacity-60"
                )}
              >
                <ShoppingCart className="w-4 h-4" />
                {added ? "Added ✓" : "Add to Cart"}
              </button>
              <button
                onClick={handleBuyNow}
                disabled={!selectedSize}
                className={cn(
                  "flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-bold transition-all duration-200",
                  selectedSize
                    ? "bg-brand-lime text-brand-black hover:bg-brand-lime-dim active:scale-95 shadow-lg shadow-brand-lime/15"
                    : "bg-brand-muted text-brand-text-muted cursor-not-allowed opacity-60"
                )}
              >
                Buy Now
              </button>
            </div>

            {/* Delivery perks */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              {[
                { icon: Truck, text: "Free Delivery" },
                { icon: ShieldCheck, text: "Secure Payment" },
                { icon: RefreshCcw, text: "7-Day Return" },
              ].map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-brand-card border border-brand-border text-center"
                >
                  <Icon className="w-4 h-4 text-brand-lime" />
                  <span className="text-[10px] text-brand-text-muted leading-tight">{text}</span>
                </div>
              ))}
            </div>

            {/* Care instructions */}
            {product.careInstructions && product.careInstructions.length > 0 && (
              <div className="pt-4 border-t border-brand-border">
                <p className="text-xs font-semibold text-brand-text-muted uppercase tracking-widest mb-3">
                  Care Instructions
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.careInstructions.map((inst) => (
                    <span
                      key={inst}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-brand-slate border border-brand-border text-xs text-brand-text-secondary"
                    >
                      <span>{CARE_ICONS[inst] ?? "•"}</span>
                      {inst}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
