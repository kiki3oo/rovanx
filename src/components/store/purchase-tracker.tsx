"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/tracking";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    ttq?: { track: (event: string, params?: Record<string, unknown>) => void };
    gtag?: (...args: unknown[]) => void;
  }
}

export function PurchaseTracker({
  reference,
  total,
  currency = "MAD",
  items
}: {
  reference: string;
  total: number;
  currency?: string;
  items?: Array<{ id: string; name?: string; price?: number; quantity?: number }>;
}) {
  useEffect(() => {
    // Prevent duplicate fires per session
    const storageKey = `rovanx-purchased-${reference}`;
    try {
      if (window.sessionStorage.getItem(storageKey)) return;
      window.sessionStorage.setItem(storageKey, "1");
    } catch {
      // ignore
    }

    // COD: for Meta the order is a Lead (eventID = reference, the same id Sanadokom uses for
    // its server Lead). Sanadokom sends the Purchase itself once the parcel is delivered,
    // so Meta optimizes on delivered orders. TikTok and GA4 keep their purchase event.
    trackEvent("Purchase", {
      metaEventName: "Lead",
      value: total,
      currency,
      eventId: reference,
      items: (items || []).map((item) => ({ ...item }))
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reference, total, currency]);

  return null;
}
