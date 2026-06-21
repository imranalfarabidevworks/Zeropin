"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Check } from "lucide-react";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitted(true);
    setLoading(false);
  };

  return (
    <section className="bg-brand-charcoal border-y border-brand-border py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Label */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-lime/10 border border-brand-lime/20 mb-5">
            <span className="text-xs font-semibold text-brand-lime uppercase tracking-widest">
              Exclusive Access
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-brand-text-primary mb-3">
            Be the First to Know.
          </h2>
          <p className="text-brand-text-secondary text-sm sm:text-base mb-8 max-w-xl mx-auto">
            Join the Zeropin insider list and get{" "}
            <span className="text-brand-lime font-semibold">10% off your first order</span>,
            early drop access, and exclusive promos straight to your inbox.
          </p>

          {!submitted ? (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="flex-1 px-4 py-3 rounded-xl bg-brand-slate border border-brand-border text-brand-text-primary placeholder:text-brand-text-muted text-sm focus:outline-none focus:border-brand-lime/50 focus:ring-1 focus:ring-brand-lime/30 transition-all"
              />
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand-lime text-brand-black font-bold text-sm rounded-xl hover:bg-brand-lime-dim active:scale-95 disabled:opacity-70 transition-all duration-200"
              >
                {loading ? (
                  <span className="w-4 h-4 border-2 border-brand-black/30 border-t-brand-black rounded-full animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
                {loading ? "Joining…" : "Get 10% Off"}
              </button>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-3 px-6 py-3 bg-green-500/10 border border-green-500/30 rounded-xl text-green-400 font-semibold text-sm"
            >
              <Check className="w-5 h-5" />
              You&apos;re in! Check your inbox for your discount code.
            </motion.div>
          )}

          <p className="mt-4 text-xs text-brand-text-muted">
            No spam, ever. Unsubscribe anytime.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
