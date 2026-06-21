/**
 * Zeropin — MongoDB Seed Script
 * Run: npx ts-node src/lib/db/seed.ts
 * (Requires MONGODB_URI in .env.local)
 */

import mongoose from "mongoose";
import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

// Inline the schema here to avoid Next.js module issues in a plain TS script
const MONGODB_URI = process.env.MONGODB_URI!;

const ProductImageSchema = new mongoose.Schema(
  { url: String, alt: String, isPrimary: { type: Boolean, default: false } },
  { _id: false }
);

const ProductSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: String,
    shortDescription: String,
    price: Number,
    discountPrice: Number,
    images: [ProductImageSchema],
    sizes: [String],
    stock: { type: Map, of: Number },
    rating: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
    tags: [String],
    isActive: { type: Boolean, default: true },
    isFeatured: { type: Boolean, default: false },
    fabricGSM: Number,
    fabricType: String,
    careInstructions: [String],
  },
  { timestamps: true }
);

const SEED_PRODUCTS = [
  {
    title: "Void Black Essential",
    slug: "void-black-essential",
    description:
      "Pure minimalism in 180 GSM combed cotton. Pre-shrunk, enzyme-washed for ultra-soft feel right out of the box.",
    shortDescription: "180 GSM enzyme-washed minimalist black tee",
    price: 1200,
    discountPrice: 849,
    images: [
      {
        url: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80",
        alt: "Void Black Essential T-shirt",
        isPrimary: true,
      },
    ],
    sizes: ["M", "L", "XL", "XXL"],
    stock: new Map([["M", 45], ["L", 38], ["XL", 20], ["XXL", 10]]),
    rating: 4.9,
    reviewCount: 218,
    tags: ["black", "essential", "minimalist"],
    isActive: true,
    isFeatured: true,
    fabricGSM: 180,
    fabricType: "100% Combed Cotton",
    careInstructions: ["Machine wash cold", "Do not bleach", "Tumble dry low"],
  },
  {
    title: "Phantom Slate Oversized",
    slug: "phantom-slate-oversized",
    description:
      "Boxy, streetwear-ready silhouette in a washed slate finish. 200 GSM heavyweight fabric.",
    shortDescription: "200 GSM heavyweight oversized streetwear tee",
    price: 1400,
    discountPrice: 999,
    images: [
      {
        url: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80",
        alt: "Phantom Slate Oversized T-shirt",
        isPrimary: true,
      },
    ],
    sizes: ["M", "L", "XL", "XXL"],
    stock: new Map([["M", 30], ["L", 50], ["XL", 25], ["XXL", 15]]),
    rating: 4.8,
    reviewCount: 174,
    tags: ["oversized", "slate", "streetwear"],
    isActive: true,
    isFeatured: true,
    fabricGSM: 200,
    fabricType: "100% Combed Cotton",
    careInstructions: ["Machine wash cold", "Hang dry"],
  },
  {
    title: "Acid Lime Statement",
    slug: "acid-lime-statement",
    description:
      "Our signature neon-lime graphic tee with a rubberised chest print that stays bold through 100+ washes.",
    shortDescription: "Neon-lime graphic tee with rubberised print",
    price: 1300,
    discountPrice: 929,
    images: [
      {
        url: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80",
        alt: "Acid Lime Statement T-shirt",
        isPrimary: true,
      },
    ],
    sizes: ["M", "L", "XL", "XXL"],
    stock: new Map([["M", 20], ["L", 35], ["XL", 40], ["XXL", 8]]),
    rating: 4.7,
    reviewCount: 96,
    tags: ["lime", "graphic", "statement"],
    isActive: true,
    isFeatured: true,
    fabricGSM: 180,
    fabricType: "100% Combed Cotton",
    careInstructions: ["Machine wash cold inside-out", "Do not bleach"],
  },
];

async function seed() {
  console.log("🌱 Connecting to MongoDB…");
  await mongoose.connect(MONGODB_URI);

  const Product =
    mongoose.models.Product ?? mongoose.model("Product", ProductSchema);

  console.log("🗑  Clearing existing products…");
  await Product.deleteMany({});

  console.log("📦 Inserting seed products…");
  await Product.insertMany(SEED_PRODUCTS);

  console.log(`✅ Seeded ${SEED_PRODUCTS.length} products successfully.`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error("❌ Seed failed:", err);
  process.exit(1);
});
