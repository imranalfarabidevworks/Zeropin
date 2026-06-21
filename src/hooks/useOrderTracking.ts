"use client";

import { useState } from "react";

interface TrackingResult {
  trackingCode: string;
  orderStatus: string;
  customer: { name: string };
  items: { title: string; size: string; quantity: number }[];
  finalAmount: number;
  createdAt: string;
  statusHistory: { status: string; changedAt: string; note?: string }[];
}

export function useOrderTracking() {
  const [result, setResult] = useState<TrackingResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const track = async (code: string) => {
    if (!code.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch(
        `/api/track-order?code=${encodeURIComponent(code.trim().toUpperCase())}`
      );
      const json = await res.json();

      if (!json.success) throw new Error(json.error ?? "Order not found");
      setResult(json.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  return { result, loading, error, track };
}
