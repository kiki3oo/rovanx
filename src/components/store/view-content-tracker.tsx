"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/tracking";

export function ViewContentTracker({
  productId,
  name,
  price
}: {
  productId: string;
  name: string;
  price: number;
}) {
  useEffect(() => {
    trackEvent("ViewContent", {
      value: price,
      items: [{ id: productId, name, price, quantity: 1 }]
    });
  }, [productId, name, price]);

  return null;
}
