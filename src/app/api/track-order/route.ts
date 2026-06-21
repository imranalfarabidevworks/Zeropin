import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db/mongoose";
import Order from "@/models/Order";
import { ApiResponse } from "@/types";

// GET /api/track-order?code=ZRP-XXXXXX-XXXX
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const code = searchParams.get("code")?.trim().toUpperCase();

    if (!code) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: "Tracking code is required" },
        { status: 400 }
      );
    }

    await connectToDatabase();

    const order = await Order.findOne({ trackingCode: code })
      .select(
        "trackingCode orderStatus customer.name items.title items.size items.quantity payment.method finalAmount createdAt statusHistory"
      )
      .lean();

    if (!order) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: "Order not found" },
        { status: 404 }
      );
    }

    return NextResponse.json<ApiResponse>({
      success: true,
      data: order,
    });
  } catch (err) {
    console.error("[GET /api/track-order]", err);
    return NextResponse.json<ApiResponse>(
      { success: false, error: "Server error" },
      { status: 500 }
    );
  }
}
