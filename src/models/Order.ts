/**
 * Zeropin — Order Mongoose Schema
 * Handles COD, bKash, and Nagad payment orders.
 */

import mongoose, { Schema, Document, Model } from "mongoose";
import { TShirtSize, PaymentMethod } from "@/types";

// ─── Interfaces ───────────────────────────────────────────────────────────────

export interface IOrderItem {
  productId: mongoose.Types.ObjectId;
  title: string;
  size: TShirtSize;
  quantity: number;
  price: number;
  discountPrice: number;
  imageUrl: string;
}

export interface ICustomer {
  name: string;
  phone: string;
  email?: string;
  address: string;
  city: string;
  district: string;
}

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "refunded";

export type PaymentStatus = "unpaid" | "pending" | "paid" | "failed" | "refunded";

export interface IPaymentDetails {
  method: PaymentMethod;
  transactionId?: string;   // bKash/Nagad trxID
  senderNumber?: string;    // Mobile number used to pay
  paymentStatus: PaymentStatus;
  paidAt?: Date;
  gatewayResponse?: Record<string, unknown>; // Raw gateway response object
}

export interface IOrder extends Document {
  trackingCode: string;
  customer: ICustomer;
  items: IOrderItem[];
  payment: IPaymentDetails;
  orderStatus: OrderStatus;
  subtotal: number;
  discountAmount: number;
  shippingFee: number;
  finalAmount: number;
  promoCode?: string;
  notes?: string;
  statusHistory: { status: OrderStatus; changedAt: Date; note?: string }[];
  createdAt: Date;
  updatedAt: Date;
}

// ─── Sub-schemas ──────────────────────────────────────────────────────────────

const OrderItemSchema = new Schema<IOrderItem>(
  {
    productId: { type: Schema.Types.ObjectId, ref: "Product", required: true },
    title: { type: String, required: true },
    size: { type: String, enum: ["S", "M", "L", "XL", "XXL"], required: true },
    quantity: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true },
    discountPrice: { type: Number, required: true },
    imageUrl: { type: String, required: true },
  },
  { _id: false }
);

const CustomerSchema = new Schema<ICustomer>(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, trim: true, lowercase: true },
    address: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    district: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const PaymentDetailsSchema = new Schema<IPaymentDetails>(
  {
    method: { type: String, enum: ["cod", "bkash", "nagad"], required: true },
    transactionId: { type: String, trim: true },
    senderNumber: { type: String, trim: true },
    paymentStatus: {
      type: String,
      enum: ["unpaid", "pending", "paid", "failed", "refunded"],
      default: "unpaid",
    },
    paidAt: { type: Date },
    gatewayResponse: { type: Schema.Types.Mixed },
  },
  { _id: false }
);

// ─── Main Order Schema ────────────────────────────────────────────────────────

const OrderSchema = new Schema<IOrder>(
  {
    trackingCode: {
      type: String,
      unique: true,
      uppercase: true,
    },
    customer: { type: CustomerSchema, required: true },
    items: { type: [OrderItemSchema], required: true },
    payment: { type: PaymentDetailsSchema, required: true },
    orderStatus: {
      type: String,
      enum: ["pending", "confirmed", "processing", "shipped", "delivered", "cancelled", "refunded"],
      default: "pending",
    },
    subtotal: { type: Number, required: true },
    discountAmount: { type: Number, default: 0 },
    shippingFee: { type: Number, default: 0 },
    finalAmount: { type: Number, required: true },
    promoCode: { type: String, trim: true, uppercase: true },
    notes: { type: String, maxlength: 500 },
    statusHistory: [
      {
        status: { type: String, required: true },
        changedAt: { type: Date, default: Date.now },
        note: { type: String },
        _id: false,
      },
    ],
  },
  { timestamps: true }
);

// ─── Pre-save: generate tracking code ────────────────────────────────────────

OrderSchema.pre<IOrder>("save", function (next) {
  if (this.isNew) {
    const ts = Date.now().toString(36).toUpperCase();
    const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
    this.trackingCode = `ZRP-${ts}-${rand}`;
    this.statusHistory = [{ status: this.orderStatus, changedAt: new Date() }];
  }
  next();
});

// ─── Indexes ──────────────────────────────────────────────────────────────────

OrderSchema.index({ trackingCode: 1 }, { unique: true });
OrderSchema.index({ "customer.phone": 1 });
OrderSchema.index({ orderStatus: 1 });
OrderSchema.index({ createdAt: -1 });

// ─── Export ───────────────────────────────────────────────────────────────────

const Order: Model<IOrder> =
  mongoose.models.Order ?? mongoose.model<IOrder>("Order", OrderSchema);

export default Order;
