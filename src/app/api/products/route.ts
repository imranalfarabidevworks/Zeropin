import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db/mongoose";
import Product from "@/models/Product";
import { ApiResponse } from "@/types";

// ── GET /api/products ──────────────────────────────────────────────────────────
export async function GET(req: NextRequest) {
  try {
    await connectToDatabase();

    const { searchParams } = new URL(req.url);
    const page = Math.max(1, parseInt(searchParams.get("page") ?? "1"));
    const limit = Math.min(50, parseInt(searchParams.get("limit") ?? "12"));
    const size = searchParams.get("size");
    const sortParam = searchParams.get("sort") ?? "newest";
    const featured = searchParams.get("featured");

    // Build filter
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const filter: Record<string, any> = { isActive: true };
    if (size) filter.sizes = size;
    if (featured === "true") filter.isFeatured = true;

    // Build sort
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const sort: Record<string, any> = {};
    switch (sortParam) {
      case "price-asc":
        sort.discountPrice = 1;
        break;
      case "price-desc":
        sort.discountPrice = -1;
        break;
      case "rating":
        sort.rating = -1;
        break;
      default:
        sort.createdAt = -1;
    }

    const [products, total] = await Promise.all([
      Product.find(filter)
        .sort(sort)
        .skip((page - 1) * limit)
        .limit(limit)
        .select("-__v")
        .lean(),
      Product.countDocuments(filter),
    ]);

    return NextResponse.json<ApiResponse>({
      success: true,
      data: {
        products,
        pagination: {
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit),
          hasMore: page * limit < total,
        },
      },
    });
  } catch (err) {
    console.error("[GET /api/products]", err);
    return NextResponse.json<ApiResponse>(
      { success: false, error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}

// ── POST /api/products (admin only — protect with auth middleware in production) ──
export async function POST(req: NextRequest) {
  try {
    await connectToDatabase();

    const body = await req.json();
    const product = await Product.create(body);

    return NextResponse.json<ApiResponse>(
      { success: true, data: product, message: "Product created successfully" },
      { status: 201 }
    );
  } catch (err: unknown) {
    console.error("[POST /api/products]", err);
    const message =
      err instanceof Error ? err.message : "Failed to create product";
    return NextResponse.json<ApiResponse>(
      { success: false, error: message },
      { status: 400 }
    );
  }
}
