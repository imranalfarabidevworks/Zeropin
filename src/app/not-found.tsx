import Link from "next/link";
import { Zap, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-brand-black flex items-center justify-center px-4 text-center">
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-brand-lime/5 blur-3xl" />
      </div>

      <div className="relative">
        {/* Large 404 */}
        <p className="text-[140px] sm:text-[200px] font-black leading-none text-brand-lime/10 select-none mb-0">
          404
        </p>

        <div className="-mt-8 sm:-mt-12">
          <div className="inline-flex items-center gap-2 mb-5">
            <span className="w-7 h-7 rounded-md bg-brand-lime flex items-center justify-center">
              <Zap className="w-4 h-4 text-brand-black fill-brand-black" />
            </span>
            <span className="text-xl font-black text-brand-text-primary">
              ZERO<span className="text-brand-lime">PIN</span>
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-brand-text-primary mb-3">
            Page Not Found
          </h1>
          <p className="text-brand-text-secondary text-sm mb-8 max-w-xs mx-auto">
            Looks like this page dropped off the rack. Let&apos;s get you back to the good stuff.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand-lime text-brand-black font-bold rounded-xl hover:bg-brand-lime-dim transition-colors text-sm"
            >
              Back to Home
            </Link>
            <Link
              href="/shop"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand-slate border border-brand-border text-brand-text-primary font-semibold rounded-xl hover:border-brand-lime/30 hover:text-brand-lime transition-all text-sm"
            >
              Browse Shop
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
