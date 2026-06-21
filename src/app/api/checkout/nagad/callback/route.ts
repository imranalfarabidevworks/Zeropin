/**
 * GET /api/checkout/nagad/callback
 *
 * Nagad redirects here after payment with a signed payload.
 * Query params: payment_ref_id, status, additional_merchant_info, etc.
 */

import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db/mongoose";
import Order from "@/models/Order";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
const NAGAD_BASE_URL = process.env.NAGAD_BASE_URL ?? "https://api.mynagad.com/api/dfs";
const NAGAD_MERCHANT_ID = process.env.NAGAD_MERCHANT_ID ?? "";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const paymentRefId = searchParams.get("payment_ref_id");
  const status = searchParams.get("status");
  const orderId = searchParams.get("additional_merchant_info"); // We pass orderId here

  if (status !== "Success" || !paymentRefId) {
    return NextResponse.redirect(
      `${APP_URL}/checkout/result?status=failed&reason=${status ?? "unknown"}`
    );
  }

  try {
    await connectToDatabase();

    // ── Verify the payment with Nagad ──────────────────────────────────────
    const verifyRes = await fetch(
      `${NAGAD_BASE_URL}/verify/payment/${paymentRefId}`,
      {
        method: "GET",
        headers: {
          "X-KM-Api-Version": "v-0.2.0",
          "X-KM-IP-V4": "127.0.0.1",
          "X-KM-Client-Type": "PC_WEB",
          "X-KM-Merchant-Id": NAGAD_MERCHANT_ID,
        },
      }
    );

    const verifyData = await verifyRes.json();

    if (verifyData.status !== "Success") {
      console.error("[Nagad verify failed]", verifyData);
      return NextResponse.redirect(`${APP_URL}/checkout/result?status=failed&reason=verify`);
    }

    // ── Update our Order ──────────────────────────────────────────────────
    const order = await Order.findByIdAndUpdate(
      orderId,
      {
        $set: {
          "payment.paymentStatus": "paid",
          "payment.transactionId": verifyData.merchantOrderId,
          "payment.senderNumber": verifyData.msisdn2,
          "payment.paidAt": new Date(),
          "payment.gatewayResponse": verifyData,
          orderStatus: "confirmed",
        },
        $push: {
          statusHistory: {
            status: "confirmed",
            changedAt: new Date(),
            note: `Nagad payment verified. Ref: ${paymentRefId}`,
          },
        },
      },
      { new: true }
    );

    if (!order) {
      return NextResponse.redirect(`${APP_URL}/checkout/result?status=failed&reason=order_not_found`);
    }

    return NextResponse.redirect(
      `${APP_URL}/checkout/result?status=success&tracking=${order.trackingCode}`
    );
  } catch (err) {
    console.error("[GET /api/checkout/nagad/callback]", err);
    return NextResponse.redirect(`${APP_URL}/checkout/result?status=failed&reason=server_error`);
  }
}
