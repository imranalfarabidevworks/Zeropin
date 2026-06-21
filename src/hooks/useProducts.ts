"use client";

import { useState, useEffect, useCallback } from "react";
import { Product } from "@/types";

interface UseProductsOptions {
  page?: number;
  limit?: number;
  size?: string;
  sort?: string;
  featured?: boolean;
}

interface ProductsResult {
  products: Product[];
  total: number;
  totalPages: number;
  hasMore: boolean;
}

export function useProducts(options: UseProductsOptions = {}) {
  const { page = 1, limit = 12, size, sort = "newest", featured } = options;

  const [data, setData] = useState<ProductsResult>({
    products: [],
    total: 0,
    totalPages: 0,
    hasMore: false,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);

    const params = new URLSearchParams({
      page: String(page),
      limit: String(limit),
      sort,
    });
    if (size) params.set("size", size);
    if (featured) params.set("featured", "true");

    try {
      const res = await fetch(`/api/products?${params.toString()}`);
      const json = await res.json();

      if (!json.success) throw new Error(json.error ?? "Failed to load products");

      setData({
        products: json.data.products,
        total: json.data.pagination.total,
        totalPages: json.data.pagination.totalPages,
        hasMore: json.data.pagination.hasMore,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, [page, limit, size, sort, featured]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return { ...data, loading, error, refetch: fetchProducts };
}
