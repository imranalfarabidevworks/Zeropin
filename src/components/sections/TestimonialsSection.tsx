"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import StarRating from "@/components/ui/StarRating";

const TESTIMONIALS = [
  {
    name: "Rafiul Islam",
    handle: "@rafiul.fits",
    location: "Dhaka",
    rating: 5,
    text: "Honestly didn't expect this level of quality for the price. The fabric is insanely soft and the stitching is solid. Washed it 10+ times — still looks brand new.",
    avatar: "RI",
    color: "#C8FF00",
  },
  {
    name: "Nadia Chowdhury",
    handle: "@nadiawears",
    location: "Chittagong",
    rating: 5,
    text: "The Phantom Slate Oversized fit is exactly what I wanted. True to size, perfect drop shoulders. Zeropin is now my go-to for streetwear basics.",
    avatar: "NC",
    color: "#a78bfa",
  },
  {
    name: "Tanvir Hossain",
    handle: "@tanvir.style",
    location: "Sylhet",
    rating: 5,
    text: "Placed the order at night, got it the next afternoon. Fast delivery, secure packaging, and the tee looked even better in person. 10/10 would order again.",
    avatar: "TH",
    color: "#f97316",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="bg-brand-black py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-lime/10 border border-brand-lime/20 mb-4"
          >
            <Quote className="w-3.5 h-3.5 text-brand-lime" />
            <span className="text-xs font-semibold text-brand-lime uppercase tracking-widest">
              Customer Stories
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-brand-text-primary"
          >
            Real People. Real Fits.
          </motion.h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map(({ name, handle, location, rating, text, avatar, color }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="relative flex flex-col gap-4 p-6 rounded-2xl bg-brand-card border border-brand-border hover:border-brand-lime/20 transition-all duration-300"
            >
              {/* Decorative quote mark */}
              <div className="absolute top-5 right-5 opacity-10">
                <Quote className="w-10 h-10 text-brand-lime" />
              </div>

              {/* Stars */}
              <StarRating rating={rating} />

              {/* Text */}
              <p className="text-sm text-brand-text-secondary leading-relaxed flex-1">
                &ldquo;{text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-2 border-t border-brand-border">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-black text-brand-black shrink-0"
                  style={{ backgroundColor: color }}
                >
                  {avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-brand-text-primary">{name}</p>
                  <p className="text-xs text-brand-text-muted">
                    {handle} · {location}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-px bg-brand-border rounded-2xl overflow-hidden border border-brand-border"
        >
          {[
            { value: "500+", label: "Happy Customers" },
            { value: "4.9★", label: "Average Rating" },
            { value: "99%", label: "On-time Delivery" },
            { value: "0%", label: "Return Rate" },
          ].map(({ value, label }) => (
            <div
              key={label}
              className="flex flex-col items-center justify-center py-7 bg-brand-card text-center"
            >
              <span className="text-2xl sm:text-3xl font-black text-brand-lime">{value}</span>
              <span className="text-xs text-brand-text-muted mt-1">{label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
