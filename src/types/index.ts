// ─── Product Types ────────────────────────────────────────────────────────────

export type TShirtSize = "S" | "M" | "L" | "XL" | "XXL";

export interface ProductImage {
  url: string;
  alt: string;
  isPrimary?: boolean;
}

export interface Product {
  _id: string;
  title: string;
  description: string;
  price: number;
  discountPrice: number;
  images: ProductImage[];
  sizes: TShirtSize[];
  stock: Record<TShirtSize, number>;
  rating: number;
  reviewCount: number;
  tags: string[];
  slug: string;
  createdAt: string;
  updatedAt: string;
}

// ─── Cart Types ───────────────────────────────────────────────────────────────

export interface CartItem {
  productId: string;
  title: string;
  price: number;
  discountPrice: number;
  imageUrl: string;
  size: TShirtSize;
  quantity: number;
  slug: string;
}

export interface CartState {
  items: CartItem[];
  isOpen: boolean;
  addItem: (item: Omit<CartItem, "quantity"> & { quantity?: number }) => void;
  removeItem: (productId: string, size: TShirtSize) => void;
  updateQuantity: (productId: string, size: TShirtSize, qty: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

// ─── Order / Checkout Types ───────────────────────────────────────────────────

export type PaymentMethod = "cod" | "bkash" | "nagad";

export interface CheckoutPayload {
  customer: {
    name: string;
    phone: string;
    email?: string;
    address: string;
    city: string;
    district: string;
  };
  items: CartItem[];
  paymentMethod: PaymentMethod;
  totalAmount: number;
  discountAmount: number;
  shippingFee: number;
  finalAmount: number;
  promoCode?: string;
  notes?: string;
}

export interface OrderResponse {
  success: boolean;
  orderId?: string;
  trackingCode?: string;
  redirectUrl?: string; // For bKash / Nagad redirect
  message: string;
}

// ─── API Response Types ───────────────────────────────────────────────────────

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// ─── Navigation Types ─────────────────────────────────────────────────────────

export interface NavLink {
  label: string;
  href: string;
}
