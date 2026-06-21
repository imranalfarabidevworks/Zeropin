"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, XCircle, Package, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

function ResultContent() {
  const params = useSearchParams();
  const status = params.get("status");
  const tracking = params.get("tracking");
  const reason = params.get("reason");

  const isSuccess = status === "success";

  return (
    <div className="min-h-screen bg-brand-black flex items-center justify-center px-4 pt-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-md w-full text-center"
      >
        {/* Icon */}
        <div className={`w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center
          ${isSuccess ? "bg-green-500/15 border border-green-500/30" : "bg-red-500/15 border border-red-500/30"}`}
        >
          {isSuccess
            ? <CheckCircle2 className="w-10 h-10 text-green-400" />
            : <XCircle className="w-10 h-10 text-red-400" />
          }
        </div>

        {/* Heading */}
        <h1 className="text-3xl sm:text-4xl font-black text-brand-text-primary mb-3">
          {isSuccess ? "Order Confirmed! 🎉" : "Payment Failed"}
        </h1>
        <p className="text-brand-text-secondary text-sm leading-relaxed mb-8">
          {isSuccess
            ? "Your Zeropin order has been placed successfully. We'll pack and dispatch it soon!"
            : `Something went wrong during payment${reason ? ` (${reason})` : ""}. Please try again or choose Cash on Delivery.`}
        </p>

        {/* Tracking */}
        {isSuccess && tracking && (
          <div className="mb-8 p-5 rounded-2xl bg-brand-card border border-brand-lime/20">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Package className="w-4 h-4 text-brand-lime" />
              <span className="text-xs text-brand-text-muted uppercase tracking-widest font-semibold">
                Tracking Code
              </span>
            </div>
            <p className="font-mono text-2xl font-black text-brand-lime">{tracking}</p>
            <p className="text-xs text-brand-text-muted mt-2">Save this code to track your order</p>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          {isSuccess ? (
            <>
              <Link
                href={`/track-order?code=${tracking}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand-lime text-brand-black font-bold rounded-xl hover:bg-brand-lime-dim transition-colors text-sm"
              >
                <Package className="w-4 h-4" />
                Track My Order
              </Link>
              <Link
                href="/shop"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand-slate border border-brand-border text-brand-text-primary font-semibold rounded-xl hover:border-brand-lime/30 hover:text-brand-lime transition-all text-sm"
              >
                Continue Shopping
                <ArrowRight className="w-4 h-4" />
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/checkout"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand-lime text-brand-black font-bold rounded-xl hover:bg-brand-lime-dim transition-colors text-sm"
              >
                Try Again
              </Link>
              <Link
                href="/shop"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand-slate border border-brand-border text-brand-text-primary font-semibold rounded-xl hover:border-brand-lime/30 hover:text-brand-lime transition-all text-sm"
              >
                Back to Shop
              </Link>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export default function CheckoutResultPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-brand-black flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-brand-lime/30 border-t-brand-lime rounded-full animate-spin" />
      </div>
    }>
      <ResultContent />
    </Suspense>
  );
}
