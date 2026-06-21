import Link from "next/link";
import { Zap, Instagram, Facebook, Twitter, Mail, Phone, MapPin } from "lucide-react";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Shop All", href: "/shop" },
  { label: "Track Order", href: "/track-order" },
  { label: "Size Guide", href: "/size-guide" },
  { label: "About Us", href: "/about" },
];

const SUPPORT_LINKS = [
  { label: "FAQ", href: "/faq" },
  { label: "Returns & Exchange", href: "/returns" },
  { label: "Shipping Policy", href: "/shipping" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

export default function Footer() {
  return (
    <footer className="bg-brand-charcoal border-t border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* ── Column 1: Brand Bio ─────────────────────────────────────── */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <span className="w-7 h-7 rounded-md bg-brand-lime flex items-center justify-center">
                <Zap className="w-4 h-4 text-brand-black fill-brand-black" />
              </span>
              <span className="text-xl font-black text-brand-text-primary">
                ZERO<span className="text-brand-lime">PIN</span>
              </span>
            </Link>
            <p className="text-sm text-brand-text-secondary leading-relaxed mb-5">
              Premium T-shirts crafted for those who refuse to blend in. 180+ GSM combed
              cotton, enzyme-washed for softness that outlasts trends.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Instagram, href: "https://instagram.com/zeropin" },
                { icon: Facebook, href: "https://facebook.com/zeropin" },
                { icon: Twitter, href: "https://twitter.com/zeropin" },
              ].map(({ icon: Icon, href }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-brand-slate border border-brand-border flex items-center justify-center text-brand-text-secondary hover:text-brand-lime hover:border-brand-lime/40 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* ── Column 2: Quick Links ──────────────────────────────────── */}
          <div>
            <h3 className="text-sm font-semibold text-brand-text-primary uppercase tracking-widest mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-brand-text-secondary hover:text-brand-lime transition-colors duration-200"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Column 3: Support ─────────────────────────────────────── */}
          <div>
            <h3 className="text-sm font-semibold text-brand-text-primary uppercase tracking-widest mb-4">
              Support
            </h3>
            <ul className="space-y-2.5">
              {SUPPORT_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-brand-text-secondary hover:text-brand-lime transition-colors duration-200"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Column 4: Contact ─────────────────────────────────────── */}
          <div>
            <h3 className="text-sm font-semibold text-brand-text-primary uppercase tracking-widest mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-brand-text-secondary">
                <Phone className="w-4 h-4 mt-0.5 text-brand-lime shrink-0" />
                <span>+880 1700-000000</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-brand-text-secondary">
                <Mail className="w-4 h-4 mt-0.5 text-brand-lime shrink-0" />
                <span>support@zeropin.com.bd</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-brand-text-secondary">
                <MapPin className="w-4 h-4 mt-0.5 text-brand-lime shrink-0" />
                <span>Dhaka, Bangladesh 🇧🇩</span>
              </li>
            </ul>
            <div className="mt-5 p-3 bg-brand-slate rounded-lg border border-brand-border">
              <p className="text-xs text-brand-text-muted mb-1">Business Hours</p>
              <p className="text-sm text-brand-text-secondary">
                Sat – Thu &nbsp;|&nbsp; 10AM – 9PM
              </p>
            </div>
          </div>
        </div>

        {/* ── Bottom bar ──────────────────────────────────────────────── */}
        <div className="mt-12 pt-6 border-t border-brand-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-brand-text-muted">
          <span>© {new Date().getFullYear()} Zeropin. All rights reserved.</span>
          <span>Made with ♥ in Bangladesh</span>
        </div>
      </div>
    </footer>
  );
}
