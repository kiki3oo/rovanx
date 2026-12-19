// Client-side helpers that fire the same funnel event to every loaded tracker
// (Meta Pixel, TikTok Pixel, GA4). Safe to call when a tracker is not loaded.

type TrackItem = {
  id: string;
  name?: string;
  price?: number;
  quantity?: number;
};

type TrackPayload = {
  value?: number;
  currency?: string;
  items?: TrackItem[];
  eventId?: string;
  /** Meta event name to use instead of the default one (e.g. "Lead" for a COD order). */
  metaEventName?: string;
};

type MetaEvent = "ViewContent" | "AddToCart" | "InitiateCheckout" | "Purchase";

const tiktokNames: Record<MetaEvent, string> = {
  ViewContent: "ViewContent",
  AddToCart: "AddToCart",
  InitiateCheckout: "InitiateCheckout",
  Purchase: "CompletePayment"
};

const gaNames: Record<MetaEvent, string> = {
  ViewContent: "view_item",
  AddToCart: "add_to_cart",
  InitiateCheckout: "begin_checkout",
  Purchase: "purchase"
};

type TrackerWindow = Window & {
  fbq?: (...args: unknown[]) => void;
  ttq?: { track: (event: string, params?: Record<string, unknown>) => void };
  gtag?: (...args: unknown[]) => void;
};

export function trackEvent(event: MetaEvent, payload: TrackPayload = {}) {
  if (typeof window === "undefined") return;
  const w = window as TrackerWindow;
  const currency = payload.currency || "MAD";
  const items = payload.items || [];
  const contentIds = items.map((item) => item.id);

  try {
    if (typeof w.fbq === "function") {
      const params: Record<string, unknown> = {
        currency,
        content_type: "product",
        content_ids: contentIds,
        contents: items.map((item) => ({ id: item.id, quantity: item.quantity ?? 1 })),
        num_items: items.reduce((sum, item) => sum + (item.quantity ?? 1), 0)
      };
      if (typeof payload.value === "number") params.value = payload.value;
      const metaEvent = payload.metaEventName || event;
      if (payload.eventId) {
        w.fbq("track", metaEvent, params, { eventID: payload.eventId });
      } else {
        w.fbq("track", metaEvent, params);
      }
    }
  } catch {
    // never break the page because of a tracker
  }

  try {
    if (w.ttq && typeof w.ttq.track === "function") {
      w.ttq.track(tiktokNames[event], {
        value: payload.value,
        currency,
        content_type: "product",
        contents: items.map((item) => ({
          content_id: item.id,
          content_name: item.name,
          quantity: item.quantity ?? 1,
          price: item.price
        })),
        ...(payload.eventId ? { event_id: payload.eventId } : {})
      });
    }
  } catch {
    // ignore
  }

  try {
    if (typeof w.gtag === "function") {
      w.gtag("event", gaNames[event], {
        currency,
        value: payload.value,
        ...(payload.eventId ? { transaction_id: payload.eventId } : {}),
        items: items.map((item) => ({
          item_id: item.id,
          item_name: item.name,
          price: item.price,
          quantity: item.quantity ?? 1
        }))
      });
    }
  } catch {
    // ignore
  }
}

let checkoutStarted = false;

/** Fires InitiateCheckout at most once per page load (first interaction with a COD form). */
export function trackInitiateCheckoutOnce(payload: TrackPayload = {}) {
  if (checkoutStarted) return;
  checkoutStarted = true;
  trackEvent("InitiateCheckout", payload);
}
