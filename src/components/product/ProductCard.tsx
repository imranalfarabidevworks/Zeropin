"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingCart, Eye } from "lucide-react";
import { Product, TShirtSize } from "@/types";
import { useCartStore } from "@/context/cartStore";
import { cn, formatBDT, discountPercent } from "@/lib/utils";
import StarRating from "@/components/ui/StarRating";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState<TShirtSize | null>(null);
  const [added, setAdded] = useState(false);
  const { addItem } = useCartStore();

  const handleAddToCart = () => {
    if (!selectedSize) return;
    addItem({
      productId: product._id,
      title: product.title,
      price: product.price,
      discountPrice: product.discountPrice,
      imageUrl: product.images[0]?.url ?? "",
      size: selectedSize,
      slug: product.slug,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const pct = discountPercent(product.price, product.discountPrice);

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="group relative bg-brand-card rounded-2xl border border-brand-border hover:border-brand-lime/25 transition-all duration-300 overflow-hidden flex flex-col shadow-lg hover:shadow-brand-lime/5 hover:shadow-xl"
    >
      {/* ── Product Image ────────────────────────────────────────────── */}
      <div className="relative aspect-[3/4] overflow-hidden bg-brand-slate">
        <Image
          src={product.images[0]?.url ?? ""}
          alt={product.images[0]?.alt ?? product.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover object-center transition-transform duration-700 group-hover:scale-110"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-card/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {pct > 0 && (
            <span className="px-2 py-0.5 bg-brand-lime text-brand-black text-[10px] font-black rounded uppercase tracking-wide">
              -{pct}%
            </span>
          )}
          <span className="px-2 py-0.5 bg-brand-black/70 backdrop-blur text-brand-text-secondary text-[10px] font-medium rounded border border-brand-border">
            {product.fabricGSM ?? 180} GSM
          </span>
        </div>

        {/* Quick view overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Link
            href={`/shop/${product.slug}`}
            className="flex items-center gap-2 px-4 py-2 bg-brand-black/80 backdrop-blur text-brand-text-primary text-xs font-semibold rounded-full border border-brand-border hover:border-brand-lime/40 hover:text-brand-lime transition-all"
          >
            <Eye className="w-3.5 h-3.5" />
            Quick View
          </Link>
        </div>
      </div>

      {/* ── Card Body ────────────────────────────────────────────────── */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        {/* Title & Rating */}
        <div>
          <Link
            href={`/shop/${product.slug}`}
            className="text-sm font-bold text-brand-text-primary hover:text-brand-lime transition-colors line-clamp-2 leading-snug"
          >
            {product.title}
          </Link>
          <div className="mt-1.5">
            <StarRating rating={product.rating} reviewCount={product.reviewCount} />
          </div>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2">
          <span className="text-lg font-black text-brand-lime">
            {formatBDT(product.discountPrice)}
          </span>
          {product.price !== product.discountPrice && (
            <span className="text-xs text-brand-text-muted line-through">
              {formatBDT(product.price)}
            </span>
          )}
        </div>

        {/* Size Selector */}
        <div>
          <p className="text-xs text-brand-text-muted mb-1.5 uppercase tracking-widest font-medium">
            Select Size
          </p>
          <div className="flex flex-wrap gap-1.5">
            {product.sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size === selectedSize ? null : size)}
                className={cn(
                  "px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all duration-150",
                  selectedSize === size
                    ? "bg-brand-lime text-brand-black border-brand-lime"
                    : "bg-brand-slate text-brand-text-secondary border-brand-border hover:border-brand-lime/40 hover:text-brand-lime"
                )}
                aria-pressed={selectedSize === size}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Add to Cart */}
        <button
          onClick={handleAddToCart}
          disabled={!selectedSize}
          className={cn(
            "mt-auto w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold transition-all duration-200",
            selectedSize
              ? added
                ? "bg-green-500/20 text-green-400 border border-green-500/30"
                : "bg-brand-lime text-brand-black hover:bg-brand-lime-dim active:scale-95 shadow-md shadow-brand-lime/15"
              : "bg-brand-slate text-brand-text-muted border border-brand-border cursor-not-allowed"
          )}
        >
          <ShoppingCart className="w-4 h-4" />
          {added ? "Added to Cart ✓" : selectedSize ? "Add to Cart" : "Select a Size"}
        </button>
      </div>
    </motion.article>
  );
}
