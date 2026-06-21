# ⚡ Zeropin — Premium T-shirt E-commerce

A high-converting, ultra-premium e-commerce landing page for the Zeropin T-shirt brand — built with **Next.js 14 App Router**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Zustand**, and **MongoDB**.

---

## 🗂 Folder Structure

```
zeropin/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── checkout/
│   │   │   │   ├── route.ts              ← Main checkout: COD / bKash / Nagad
│   │   │   │   ├── bkash/callback/       ← bKash payment callback
│   │   │   │   └── nagad/callback/       ← Nagad payment callback
│   │   │   ├── products/route.ts         ← GET all products / POST create
│   │   │   └── track-order/route.ts      ← Order tracking by tracking code
│   │   ├── checkout/
│   │   │   ├── page.tsx                  ← Full checkout form
│   │   │   └── result/page.tsx           ← Order success / failure page
│   │   ├── shop/
│   │   │   ├── page.tsx                  ← All products with filters & sort
│   │   │   └── [slug]/page.tsx           ← Individual product detail page
│   │   ├── track-order/page.tsx          ← Public order tracking page
│   │   ├── not-found.tsx                 ← Custom 404 page
│   │   ├── layout.tsx                    ← Root layout (Navbar, Footer, Cart)
│   │   ├── page.tsx                      ← Landing page (all sections)
│   │   └── globals.css                   ← Global Tailwind + custom styles
│   │
│   ├── components/
│   │   ├── cart/
│   │   │   └── CartDrawer.tsx            ← Slide-in cart with quantity controls
│   │   ├── layout/
│   │   │   ├── Navbar.tsx                ← Glassmorphic fixed navbar + cart badge
│   │   │   ├── AnnouncementBar.tsx       ← Infinite marquee ticker
│   │   │   └── Footer.tsx                ← 4-column footer
│   │   ├── product/
│   │   │   └── ProductCard.tsx           ← Full product card with size selector
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx           ← Full-screen hero with CTA
│   │   │   ├── FabricSection.tsx         ← Fabric quality highlights
│   │   │   ├── FeaturedProducts.tsx      ← 3-product featured grid + "View All"
│   │   │   ├── TrustSection.tsx          ← Trust badges + payment methods
│   │   │   ├── TestimonialsSection.tsx   ← Customer reviews + stats
│   │   │   └── NewsletterSection.tsx     ← Email capture with 10% off offer
│   │   └── ui/
│   │       ├── Button.tsx                ← Reusable button (4 variants)
│   │       ├── Badge.tsx                 ← Reusable badge (5 variants)
│   │       ├── Skeleton.tsx              ← Loading skeletons for product grid
│   │       └── StarRating.tsx            ← Fractional star rating display
│   │
│   ├── context/
│   │   └── cartStore.ts                  ← Zustand cart store (persisted)
│   │
│   ├── hooks/
│   │   ├── useProducts.ts                ← Fetch products from API
│   │   └── useOrderTracking.ts           ← Track order by code
│   │
│   ├── lib/
│   │   ├── db/
│   │   │   ├── mongoose.ts               ← MongoDB connection with global cache
│   │   │   └── seed.ts                   ← Seed script for dev/staging
│   │   └── utils/
│   │       ├── index.ts                  ← cn(), formatBDT(), slugify(), etc.
│   │       └── productData.ts            ← Static seed data (3 featured products)
│   │
│   ├── models/
│   │   ├── Product.ts                    ← Mongoose product schema
│   │   └── Order.ts                      ← Mongoose order schema
│   │
│   ├── types/
│   │   └── index.ts                      ← All shared TypeScript types
│   │
│   └── middleware.ts                     ← Security headers + CORS
│
├── .env.example                          ← Environment variable template
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 🚀 Getting Started

### 1. Clone & Install

```bash
git clone https://github.com/your-org/zeropin.git
cd zeropin
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env.local
```

Edit `.env.local` and fill in:

| Variable | Description |
|---|---|
| `MONGODB_URI` | MongoDB Atlas connection string |
| `NEXT_PUBLIC_APP_URL` | Your deployed URL (or `http://localhost:3000`) |
| `BKASH_APP_KEY` | bKash Tokenized Checkout app key |
| `BKASH_APP_SECRET` | bKash app secret |
| `BKASH_USERNAME` | bKash API username |
| `BKASH_PASSWORD` | bKash API password |
| `NAGAD_MERCHANT_ID` | Nagad merchant ID |
| `NAGAD_MERCHANT_KEY` | Nagad merchant private key |

### 3. Seed the Database

```bash
npx ts-node --project tsconfig.json src/lib/db/seed.ts
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 💳 Payment Integration Details

### Cash on Delivery (COD)
- Order saved immediately with `paymentStatus: "unpaid"`
- Confirmed manually by admin or on delivery scan
- Tracking code returned instantly

### bKash Tokenized Checkout
```
POST /api/checkout         → initiates bKash session → returns bkashURL
GET  /api/checkout/bkash/callback  → bKash redirects here after payment
                           → executes payment → updates order → redirects user
```
Get sandbox credentials at [developer.bka.sh](https://developer.bka.sh)

### Nagad
```
POST /api/checkout         → initiates Nagad session → returns callBackUrl
GET  /api/checkout/nagad/callback  → Nagad redirects here after payment
                           → verifies payment → updates order → redirects user
```
Get sandbox credentials at [nagad.com.bd/developer](https://nagad.com.bd/developer)

---

## 🗄 MongoDB Schemas

### Product
| Field | Type | Notes |
|---|---|---|
| `title` | String | Required, max 120 chars |
| `slug` | String | Unique, URL-safe identifier |
| `description` | String | Up to 2000 chars |
| `price` | Number | Original MRP in BDT |
| `discountPrice` | Number | Sale price ≤ price |
| `images` | Array | `{ url, alt, isPrimary }` |
| `sizes` | String[] | Enum: S, M, L, XL, XXL |
| `stock` | Map | `{ M: 45, L: 38, ... }` |
| `rating` | Number | 0–5 |
| `fabricGSM` | Number | e.g. 180 |
| `isFeatured` | Boolean | Show on landing page |

### Order
| Field | Type | Notes |
|---|---|---|
| `trackingCode` | String | Auto-generated: `ZRP-XXXXXX-XXXX` |
| `customer` | Object | name, phone, email, address, city, district |
| `items` | Array | productId, title, size, qty, price |
| `payment.method` | String | Enum: cod, bkash, nagad |
| `payment.paymentStatus` | String | unpaid → pending → paid |
| `payment.transactionId` | String | bKash/Nagad trxID |
| `orderStatus` | String | pending → confirmed → shipped → delivered |
| `finalAmount` | Number | Total in BDT |
| `statusHistory` | Array | Full audit trail with timestamps |

---

## 🎨 Design Tokens

| Token | Value | Usage |
|---|---|---|
| `brand-lime` | `#C8FF00` | Primary accent, CTAs, highlights |
| `brand-black` | `#0A0A0A` | Page background |
| `brand-charcoal` | `#111111` | Section backgrounds |
| `brand-slate` | `#1A1A1A` | Card backgrounds |
| `brand-card` | `#141414` | Inner card surfaces |
| `brand-border` | `#2A2A2A` | All borders |

---

## 🌐 Deployment (Vercel)

```bash
npm run build     # Verify no TypeScript / build errors first
vercel --prod
```

Set all `.env.example` variables in your Vercel project dashboard under **Settings → Environment Variables**.

**Recommended add-ons:**
- MongoDB Atlas (M0 free tier for dev, M10+ for production)
- Vercel Edge Network (CDN — automatic)
- Upstash Redis (for rate limiting checkout endpoints)

---

## 📦 Key Dependencies

| Package | Purpose |
|---|---|
| `next` 14 | App Router, Server Actions, Image optimization |
| `framer-motion` | Page/section animations |
| `zustand` | Cart state with `localStorage` persistence |
| `mongoose` | MongoDB ODM with TypeScript support |
| `lucide-react` | Icon library |
| `tailwind-merge` + `clsx` | Conditional class merging |

---

## 📄 License

MIT © 2025 Zeropin. Built for the streets of Bangladesh. 🇧🇩
