import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Zeropin — Premium T-shirts Bangladesh",
    template: "%s | Zeropin",
  },
  description:
    "180+ GSM pure combed cotton T-shirts. Enzyme-washed for ultra-soft feel. Free shipping across Bangladesh. bKash, Nagad & Cash on Delivery accepted.",
  keywords: [
    "premium t-shirt bangladesh",
    "zeropin",
    "combed cotton tshirt",
    "streetwear bangladesh",
    "180 gsm tshirt",
  ],
  authors: [{ name: "Zeropin" }],
  openGraph: {
    type: "website",
    locale: "en_BD",
    url: "https://zeropin.com.bd",
    siteName: "Zeropin",
    title: "Zeropin — Premium T-shirts Bangladesh",
    description: "Ultra-premium 180 GSM combed cotton T-shirts with free shipping across Bangladesh.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zeropin — Premium T-shirts Bangladesh",
    description: "Ultra-premium 180 GSM combed cotton T-shirts.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-brand-black text-brand-text-primary antialiased font-sans">
        <Navbar />
        <CartDrawer />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
