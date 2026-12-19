export type SanadokomItem = {
  sku?: string | null;
  productName?: string | null;
  productId?: string | null;
  quantity: number;
  unitPrice: number;
};

export type SanadokomOrderData = {
  customerName: string;
  customerPhone: string;
  customerCity?: string | null;
  customerAddress?: string | null;
  customerNote?: string | null;
  totalAmount: number;
  items: SanadokomItem[];
  source?: string | null;
  utmSource?: string | null;
  utmCampaign?: string | null;
  adSet?: string | null;
  utmContent?: string | null; // Meta ad id when the ad URL uses utm_content={{ad.id}}
  utmTerm?: string | null; // Meta ad set id when the ad URL uses utm_term={{adset.id}}
  reference?: string | null; // Rovanx order reference
  // Meta matching data: Sanadokom sends the server Lead (deduplicated with the browser Lead
  // through eventId) and the Purchase when the parcel is delivered.
  eventId?: string | null;
  fbp?: string | null;
  fbc?: string | null;
  clientIpAddress?: string | null;
  clientUserAgent?: string | null;
  sourceUrl?: string | null;
  // 'sync' replaces the items/total/contact of the customer's open order (merge, cancel, correction).
  action?: 'create' | 'upsell' | 'sync';
  isUpsell?: boolean;
  previousPhone?: string | null; // for 'sync' when the customer corrected his number
};

/**
 * Asynchronously send order to Sanadokom COD Operating System
 * Non-blocking: will never crash or delay customer checkout experience
 */
export async function sendOrderToSanadokom(orderData: SanadokomOrderData): Promise<void> {
  try {
    // Both values must come from the environment: never ship a secret in the code.
    const webhookUrl = process.env.SANADOKOM_WEBHOOK_URL?.trim();
    const webhookSecret = process.env.SANADOKOM_WEBHOOK_SECRET?.trim();
    if (!webhookUrl || !webhookSecret) {
      console.warn('[Sanadokom] SANADOKOM_WEBHOOK_URL / SANADOKOM_WEBHOOK_SECRET not set, order not sent');
      return;
    }

    const payload = {
      webhookSecret,
      action: orderData.action || (orderData.isUpsell ? 'upsell' : 'create'),
      isUpsell: orderData.isUpsell || false,
      customerName: orderData.customerName,
      customerPhone: orderData.customerPhone,
      customerCity: orderData.customerCity || '',
      customerAddress: orderData.customerAddress || '',
      customerNote: orderData.customerNote || null,
      totalAmount: orderData.totalAmount,
      items: orderData.items,
      source: orderData.source || 'Rovanx Store',
      utmSource: orderData.utmSource || null,
      utmCampaign: orderData.utmCampaign || null,
      adSet: orderData.adSet || null,
      utm_content: orderData.utmContent || null,
      utm_term: orderData.utmTerm || null,
      reference: orderData.reference || null,
      eventId: orderData.eventId || null,
      fbp: orderData.fbp || null,
      fbc: orderData.fbc || null,
      clientIpAddress: orderData.clientIpAddress || null,
      clientUserAgent: orderData.clientUserAgent || null,
      sourceUrl: orderData.sourceUrl || null,
      previousPhone: orderData.previousPhone || null,
    };

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);

    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    }).finally(() => clearTimeout(timeoutId));

    if (!res.ok) {
      const errText = await res.text();
      console.warn(`[Sanadokom] HTTP ${res.status}:`, errText);
    } else {
      console.log(`[Sanadokom] Order successfully sent to Sanadokom for ${orderData.customerPhone}`);
    }
  } catch (err) {
    console.warn('[Sanadokom] Failed to send order webhook:', err);
  }
}

/**
 * Sends the final state of an order to Sanadokom after a merge, a cancellation of older
 * orders or a contact correction. Off until SANADOKOM_SYNC_ENABLED=true: an older Sanadokom
 * that does not know action "sync" would read it as a new order.
 */
export async function syncOrderToSanadokom(orderData: Omit<SanadokomOrderData, 'action' | 'isUpsell'>) {
  if (process.env.SANADOKOM_SYNC_ENABLED?.trim() !== 'true') return;
  await sendOrderToSanadokom({ ...orderData, action: 'sync' });
}
