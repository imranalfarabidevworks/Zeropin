"use client";

import { motion } from "framer-motion";
import { Layers, Droplets, Wind, Repeat } from "lucide-react";

const FEATURES = [
  {
    icon: Layers,
    title: "180+ GSM Density",
    desc: "Heavyweight enough to hold its shape wash after wash, yet breathable enough for all-day wear.",
  },
  {
    icon: Droplets,
    title: "Enzyme Washed",
    desc: "Each tee is garment-washed using bio-enzymes for a broken-in softness straight from the bag.",
  },
  {
    icon: Wind,
    title: "Pre-Shrunk Cotton",
    desc: "Combed cotton construction with pre-shrink treatment — your size stays your size, guaranteed.",
  },
  {
    icon: Repeat,
    title: "100+ Wash Durability",
    desc: "Reactive-dyed fabric with rubberised prints engineered to outlast at least 100 machine washes.",
  },
];

export default function FabricSection() {
  return (
    <section className="bg-brand-charcoal border-y border-brand-border py-16 lg:py-20">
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
            <Layers className="w-3.5 h-3.5 text-brand-lime" />
            <span className="text-xs font-semibold text-brand-lime uppercase tracking-widest">
              The Zeropin Fabric Promise
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-brand-text-primary"
          >
            Built Different. <span className="text-brand-lime">Feels Different.</span>
          </motion.h2>
        </div>

        {/* Feature grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="group flex flex-col gap-4 p-6 rounded-2xl bg-brand-card border border-brand-border hover:border-brand-lime/25 transition-all duration-300"
            >
              <div className="w-11 h-11 rounded-xl bg-brand-lime/10 border border-brand-lime/20 flex items-center justify-center group-hover:bg-brand-lime/15 transition-colors">
                <Icon className="w-5 h-5 text-brand-lime" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-brand-text-primary mb-1.5">{title}</h3>
                <p className="text-xs text-brand-text-secondary leading-relaxed">{desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom spec bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-10 flex flex-wrap justify-center gap-3"
        >
          {[
            "100% Ring-Spun Combed Cotton",
            "Reactive Dyes — No Fade",
            "Enzyme Stone Washed",
            "Double-needle Hem Stitching",
            "Tagless Neck Print",
          ].map((tag) => (
            <span
              key={tag}
              className="px-3 py-1.5 rounded-full bg-brand-slate border border-brand-border text-xs text-brand-text-secondary"
            >
              ✦ {tag}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
