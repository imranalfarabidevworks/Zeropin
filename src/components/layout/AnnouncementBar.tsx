"use client";

const MESSAGES = [
  "🔥 Exclusive Zeropin T-shirt Drop Live!",
  "Get 10% Off on Your First Order — Use Code: ZERO10",
  "Cash on Delivery & Free Shipping across Bangladesh 🇧🇩",
  "180+ GSM Pure Combed Cotton — Built to Last",
  "📦 Order before 11PM for Next-Day Dispatch",
];

const ticker = [...MESSAGES, ...MESSAGES].join("   ·   ");

export default function AnnouncementBar() {
  return (
    <div className="relative mt-16 overflow-hidden bg-brand-lime/10 border-b border-brand-lime/20 py-2.5">
      {/* Fade edges */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 z-10 bg-gradient-to-r from-brand-black to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 z-10 bg-gradient-to-l from-brand-black to-transparent" />

      <div className="flex whitespace-nowrap animate-marquee">
        <span className="inline-block text-xs sm:text-sm font-medium text-brand-lime tracking-wide px-8">
          {ticker}
        </span>
        {/* Duplicate for seamless loop */}
        <span
          className="inline-block text-xs sm:text-sm font-medium text-brand-lime tracking-wide px-8"
          aria-hidden="true"
        >
          {ticker}
        </span>
      </div>
    </div>
  );
}
