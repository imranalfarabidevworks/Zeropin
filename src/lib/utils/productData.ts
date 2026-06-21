import { Product } from "@/types";

export const FEATURED_PRODUCTS: Product[] = [
  {
    _id: "prod_001",
    title: "Void Black Essential",
    slug: "void-black-essential",
    description:
      "Pure minimalism in 180 GSM combed cotton. Pre-shrunk, enzyme-washed for ultra-soft feel right out of the box.",
    price: 1200,
    discountPrice: 849,
    images: [
      {
        url: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80",
        alt: "Void Black Essential T-shirt front",
        isPrimary: true,
      },
    ],
    sizes: ["M", "L", "XL", "XXL"],
    stock: { S: 0, M: 45, L: 38, XL: 20, XXL: 10 },
    rating: 4.9,
    reviewCount: 218,
    tags: ["black", "essential", "minimalist"],
    fabricGSM: 180,
    fabricType: "100% Combed Cotton",
    careInstructions: [],
    createdAt: "2024-06-01T00:00:00.000Z",
    updatedAt: "2024-06-01T00:00:00.000Z",
  } as unknown as Product,
  {
    _id: "prod_002",
    title: "Phantom Slate Oversized",
    slug: "phantom-slate-oversized",
    description:
      "Boxy, streetwear-ready silhouette in a washed slate finish. 200 GSM heavyweight fabric for all-season wear.",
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
    stock: { S: 0, M: 30, L: 50, XL: 25, XXL: 15 },
    rating: 4.8,
    reviewCount: 174,
    tags: ["oversized", "slate", "streetwear"],
    fabricGSM: 200,
    fabricType: "100% Combed Cotton",
    careInstructions: [],
    createdAt: "2024-06-05T00:00:00.000Z",
    updatedAt: "2024-06-05T00:00:00.000Z",
  } as unknown as Product,
  {
    _id: "prod_003",
    title: "Acid Lime Statement",
    slug: "acid-lime-statement",
    description:
      "Our signature neon-lime graphic tee — enzyme-washed 180 GSM cotton with a rubberised chest print that stays bold through 100+ washes.",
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
    stock: { S: 0, M: 20, L: 35, XL: 40, XXL: 8 },
    rating: 4.7,
    reviewCount: 96,
    tags: ["lime", "graphic", "statement"],
    fabricGSM: 180,
    fabricType: "100% Combed Cotton",
    careInstructions: [],
    createdAt: "2024-06-10T00:00:00.000Z",
    updatedAt: "2024-06-10T00:00:00.000Z",
  } as unknown as Product,
];
