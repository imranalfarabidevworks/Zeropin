/**
 * GET /api/checkout/bkash/callback
 *
 * bKash redirects to this URL after payment with:
 *   ?paymentID=XXXX&status=success|failed|cancel&apiVersion=v1.2.0-beta
 *
 * This handler verifies and executes the payment, then updates the order.
 */

import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db/mongoose";
import Order from "@/models/Order";

const BKASH_BASE_URL =
  process.env.BKASH_BASE_URL ?? "https://tokenized.sandbox.bka.sh/v1.2.0-beta";
const BKASH_APP_KEY = process.env.BKASH_APP_KEY ?? "";
const BKASH_USERNAME = process.env.BKASH_USERNAME ?? "";
const BKASH_PASSWORD = process.env.BKASH_PASSWORD ?? "";
const BKASH_APP_SECRET = process.env.BKASH_APP_SECRET ?? "";
const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

async function getBkashToken(): Promise<string> {
  const res = await fetch(`${BKASH_BASE_URL}/tokenized/checkout/token/grant`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      username: BKASH_USERNAME,
      password: BKASH_PASSWORD,
    },
    body: JSON.stringify({ app_key: BKASH_APP_KEY, app_secret: BKASH_APP_SECRET }),
  });
  const data = await res.json();
  return data.id_token as string;
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const paymentID = searchParams.get("paymentID");
  const status = searchParams.get("status");

  // ── Cancelled / Failed ─────────────────────────────────────────────────────
  if (status !== "success" || !paymentID) {
    return NextResponse.redirect(
      `${APP_URL}/checkout/result?status=failed&reason=${status ?? "unknown"}`
    );
  }

  try {
    await connectToDatabase();

    // ── Execute the bKash payment ──────────────────────────────────────────
    const token = await getBkashToken();
    const execRes = await fetch(`${BKASH_BASE_URL}/tokenized/checkout/execute`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: token,
        "X-App-Key": BKASH_APP_KEY,
      },
      body: JSON.stringify({ paymentID }),
    });

    const execData = await execRes.json();

    if (execData.statusCode !== "0000") {
      console.error("[bKash execute failed]", execData);
      return NextResponse.redirect(`${APP_URL}/checkout/result?status=failed&reason=execute`);
    }

    // ── Update our Order ──────────────────────────────────────────────────
    const orderId = execData.merchantInvoiceNumber as string;
    const order = await Order.findByIdAndUpdate(
      orderId,
      {
        $set: {
          "payment.paymentStatus": "paid",
          "payment.transactionId": execData.trxID,
          "payment.senderNumber": execData.customerMsisdn,
          "payment.paidAt": new Date(),
          "payment.gatewayResponse": execData,
          orderStatus: "confirmed",
        },
        $push: {
          statusHistory: {
            status: "confirmed",
            changedAt: new Date(),
            note: `bKash payment confirmed. TrxID: ${execData.trxID}`,
          },
        },
      },
      { new: true }
    );

    if (!order) {
      console.error("[bKash callback] Order not found:", orderId);
      return NextResponse.redirect(`${APP_URL}/checkout/result?status=failed&reason=order_not_found`);
    }

    return NextResponse.redirect(
      `${APP_URL}/checkout/result?status=success&tracking=${order.trackingCode}`
    );
  } catch (err) {
    console.error("[GET /api/checkout/bkash/callback]", err);
    return NextResponse.redirect(`${APP_URL}/checkout/result?status=failed&reason=server_error`);
  }
}
