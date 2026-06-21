/**
 * Zeropin — Product Mongoose Schema
 * Represents a premium T-shirt product in the catalog.
 */

import mongoose, { Schema, Document, Model } from "mongoose";
import { TShirtSize } from "@/types";

// ─── Sub-document interfaces ──────────────────────────────────────────────────

export interface IProductImage {
  url: string;
  alt: string;
  isPrimary: boolean;
}

export interface IProduct extends Document {
  title: string;
  slug: string;
  description: string;
  shortDescription: string;
  price: number;           // Original MRP in BDT
  discountPrice: number;   // Sale price in BDT
  images: IProductImage[];
  sizes: TShirtSize[];
  stock: Map<string, number>; // e.g. { M: 50, L: 30, XL: 20 }
  rating: number;          // 0–5
  reviewCount: number;
  tags: string[];
  isActive: boolean;
  isFeatured: boolean;
  fabricGSM: number;       // e.g. 180
  fabricType: string;      // e.g. "100% Combed Cotton"
  careInstructions: string[];
  createdAt: Date;
  updatedAt: Date;
}

// ─── Sub-schemas ──────────────────────────────────────────────────────────────

const ProductImageSchema = new Schema<IProductImage>(
  {
    url: { type: String, required: true, trim: true },
    alt: { type: String, required: true, trim: true },
    isPrimary: { type: Boolean, default: false },
  },
  { _id: false }
);

// ─── Main Product Schema ──────────────────────────────────────────────────────

const ProductSchema = new Schema<IProduct>(
  {
    title: {
      type: String,
      required: [true, "Product title is required"],
      trim: true,
      maxlength: [120, "Title cannot exceed 120 characters"],
    },
    slug: {
      type: String,
      required: [true, "Slug is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      maxlength: [2000, "Description cannot exceed 2000 characters"],
    },
    shortDescription: {
      type: String,
      maxlength: [300, "Short description cannot exceed 300 characters"],
      default: "",
    },
    price: {
      type: Number,
      required: [true, "Original price is required"],
      min: [0, "Price cannot be negative"],
    },
    discountPrice: {
      type: Number,
      required: [true, "Discount price is required"],
      min: [0, "Discount price cannot be negative"],
      validate: {
        validator(this: IProduct, value: number) {
          return value <= this.price;
        },
        message: "Discount price must be less than or equal to the original price",
      },
    },
    images: {
      type: [ProductImageSchema],
      validate: {
        validator: (arr: IProductImage[]) => arr.length > 0,
        message: "At least one product image is required",
      },
    },
    sizes: {
      type: [String],
      enum: ["S", "M", "L", "XL", "XXL"],
      required: [true, "At least one size is required"],
    },
    stock: {
      type: Map,
      of: Number,
      default: {},
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    reviewCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    tags: {
      type: [String],
      default: [],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    fabricGSM: {
      type: Number,
      default: 180,
    },
    fabricType: {
      type: String,
      default: "100% Combed Cotton",
    },
    careInstructions: {
      type: [String],
      default: [
        "Machine wash cold",
        "Do not bleach",
        "Tumble dry low",
        "Iron on low heat",
      ],
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// ─── Indexes ──────────────────────────────────────────────────────────────────

ProductSchema.index({ slug: 1 }, { unique: true });
ProductSchema.index({ isActive: 1, isFeatured: -1 });
ProductSchema.index({ tags: 1 });
ProductSchema.index({ createdAt: -1 });

// ─── Virtuals ─────────────────────────────────────────────────────────────────

ProductSchema.virtual("discountPercent").get(function (this: IProduct) {
  if (!this.price || !this.discountPrice) return 0;
  return Math.round(((this.price - this.discountPrice) / this.price) * 100);
});

// ─── Export ───────────────────────────────────────────────────────────────────

const Product: Model<IProduct> =
  mongoose.models.Product ?? mongoose.model<IProduct>("Product", ProductSchema);

export default Product;
