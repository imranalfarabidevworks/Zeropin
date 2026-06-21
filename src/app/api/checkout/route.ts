/**
 * POST /api/checkout
 *
 * Handles three payment flows:
 *  1. COD  — save order immediately, return tracking code
 *  2. bKash — initiate bKash Payment Gateway session, return redirect URL
 *  3. Nagad — initiate Nagad Payment session, return redirect URL
 *
 * PRODUCTION NOTE:
 *  • Replace bKash/Nagad sandbox credentials with live ones from .env
 *  • Verify webhook/callback signatures before marking orders as paid
 *  • Add rate-limiting and customer auth as needed
 */

import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db/mongoose";
import Order from "@/models/Order";
import { CheckoutPayload, ApiResponse, OrderResponse } from "@/types";

// ── Environment config (set these in .env.local) ──────────────────────────────
const BKASH_BASE_URL =
  process.env.BKASH_BASE_URL ?? "https://tokenized.sandbox.bka.sh/v1.2.0-beta";
const BKASH_APP_KEY = process.env.BKASH_APP_KEY ?? "BKASH_SANDBOX_APP_KEY";
const BKASH_APP_SECRET = process.env.BKASH_APP_SECRET ?? "BKASH_SANDBOX_APP_SECRET";
const BKASH_USERNAME = process.env.BKASH_USERNAME ?? "BKASH_SANDBOX_USERNAME";
const BKASH_PASSWORD = process.env.BKASH_PASSWORD ?? "BKASH_SANDBOX_PASSWORD";

const NAGAD_BASE_URL =
  process.env.NAGAD_BASE_URL ?? "https://api.mynagad.com/api/dfs";
const NAGAD_MERCHANT_ID = process.env.NAGAD_MERCHANT_ID ?? "NAGAD_SANDBOX_MERCHANT_ID";
const NAGAD_MERCHANT_KEY = process.env.NAGAD_MERCHANT_KEY ?? "NAGAD_SANDBOX_KEY";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

// ── Helpers ───────────────────────────────────────────────────────────────────

/**
 * Obtain a bKash token.
 * Docs: https://developer.bka.sh/docs/tokenized-checkout-process
 */
async function getBkashToken(): Promise<string> {
  const res = await fetch(`${BKASH_BASE_URL}/tokenized/checkout/token/grant`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      username: BKASH_USERNAME,
      password: BKASH_PASSWORD,
    },
    body: JSON.stringify({
      app_key: BKASH_APP_KEY,
      app_secret: BKASH_APP_SECRET,
    }),
  });
  const data = await res.json();
  if (!data.id_token) throw new Error("bKash token grant failed");
  return data.id_token as string;
}

/**
 * Create a bKash payment and return the bKash payment URL.
 */
async function initiateBkashPayment(
  orderId: string,
  amount: number,
  token: string
): Promise<string> {
  const res = await fetch(
    `${BKASH_BASE_URL}/tokenized/checkout/create`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: token,
        "X-App-Key": BKASH_APP_KEY,
      },
      body: JSON.stringify({
        mode: "0011", // Tokenized checkout
        payerReference: orderId,
        callbackURL: `${APP_URL}/api/checkout/bkash/callback`,
        amount: amount.toFixed(2),
        currency: "BDT",
        intent: "sale",
        merchantInvoiceNumber: orderId,
      }),
    }
  );
  const data = await res.json();
  if (data.statusCode !== "0000") {
    throw new Error(`bKash create payment failed: ${data.statusMessage}`);
  }
  return data.bkashURL as string;
}

/**
 * Initiate a Nagad payment.
 * Docs: https://nagad.com.bd/developer
 */
async function initiateNagadPayment(
  orderId: string,
  amount: number
): Promise<string> {
  // Step 1: Generate order using Nagad API
  const sensitiveData = {
    merchantId: NAGAD_MERCHANT_ID,
    orderId,
    amount: amount.toFixed(2),
    currencyCode: "050", // BDT
    challenge: crypto.randomUUID(),
  };

  const res = await fetch(
    `${NAGAD_BASE_URL}/check-out/initialize/${NAGAD_MERCHANT_ID}/${orderId}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-KM-Api-Version": "v-0.2.0",
        "X-KM-IP-V4": "127.0.0.1",
        "X-KM-Client-Type": "PC_WEB",
      },
      body: JSON.stringify({
        dateTime: new Date().toISOString().replace(/[-:.TZ]/g, "").slice(0, 14),
        sensitiveData: Buffer.from(JSON.stringify(sensitiveData)).toString("base64"),
        signature: Buffer.from(NAGAD_MERCHANT_KEY + orderId).toString("base64"),
      }),
    }
  );

  const data = await res.json();
  if (!data.callBackUrl) throw new Error("Nagad initiation failed");

  return data.callBackUrl as string;
}

// ── Main handler ──────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  try {
    await connectToDatabase();

    const body: CheckoutPayload = await req.json();

    // ── Basic validation ────────────────────────────────────────────────────
    const { customer, items, paymentMethod, finalAmount } = body;

    if (!customer?.name || !customer?.phone || !customer?.address || !customer?.district) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: "Customer details are incomplete" },
        { status: 400 }
      );
    }

    if (!items || items.length === 0) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: "Cart is empty" },
        { status: 400 }
      );
    }

    if (!["cod", "bkash", "nagad"].includes(paymentMethod)) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: "Invalid payment method" },
        { status: 400 }
      );
    }

    // ── Build order document ────────────────────────────────────────────────
    const orderDoc = new Order({
      customer,
      items: items.map((i) => ({
        productId: i.productId,
        title: i.title,
        size: i.size,
        quantity: i.quantity,
        price: i.price,
        discountPrice: i.discountPrice,
        imageUrl: i.imageUrl,
      })),
      payment: {
        method: paymentMethod,
        paymentStatus: paymentMethod === "cod" ? "unpaid" : "pending",
      },
      subtotal: body.totalAmount,
      discountAmount: body.discountAmount,
      shippingFee: body.shippingFee,
      finalAmount,
      promoCode: body.promoCode,
      notes: body.notes,
    });

    // ── COD: save immediately and return ───────────────────────────────────
    if (paymentMethod === "cod") {
      await orderDoc.save();
      return NextResponse.json<ApiResponse<OrderResponse>>({
        success: true,
        data: {
          success: true,
          orderId: orderDoc._id.toString(),
          trackingCode: orderDoc.trackingCode,
          message: "Order placed successfully! You will pay on delivery.",
        },
      });
    }

    // ── Save order in pending state before gateway redirect ────────────────
    await orderDoc.save();
    const orderId = orderDoc._id.toString();

    // ── bKash ──────────────────────────────────────────────────────────────
    if (paymentMethod === "bkash") {
      const token = await getBkashToken();
      const redirectUrl = await initiateBkashPayment(orderId, finalAmount, token);
      return NextResponse.json<ApiResponse<OrderResponse>>({
        success: true,
        data: {
          success: true,
          orderId,
          trackingCode: orderDoc.trackingCode,
          redirectUrl,
          message: "Redirecting to bKash payment gateway…",
        },
      });
    }

    // ── Nagad ──────────────────────────────────────────────────────────────
    if (paymentMethod === "nagad") {
      const redirectUrl = await initiateNagadPayment(orderId, finalAmount);
      return NextResponse.json<ApiResponse<OrderResponse>>({
        success: true,
        data: {
          success: true,
          orderId,
          trackingCode: orderDoc.trackingCode,
          redirectUrl,
          message: "Redirecting to Nagad payment gateway…",
        },
      });
    }

    // Should never reach here
    return NextResponse.json<ApiResponse>(
      { success: false, error: "Unhandled payment method" },
      { status: 400 }
    );
  } catch (err: unknown) {
    console.error("[POST /api/checkout]", err);
    return NextResponse.json<ApiResponse>(
      {
        success: false,
        error:
          err instanceof Error
            ? err.message
            : "An unexpected error occurred during checkout",
      },
      { status: 500 }
    );
  }
}
