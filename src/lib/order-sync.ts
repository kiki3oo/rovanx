import { prisma } from "@/lib/db";
import { sendOrderToGoogleSheet } from "@/lib/google-sheets";
import { syncOrderToSanadokom } from "@/lib/sanadokom";

/**
 * Pushes the current state of an order to Google Sheet and Sanadokom after the customer
 * changed it on the thank-you page (merge, cancellation of older orders, contact correction),
 * so the call center never works on an out-of-date or already-cancelled order.
 */
export async function pushOrderState(orderId: string, status: string, previousPhone?: string | null) {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { items: true, customer: true }
  });
  if (!order) return;

  const city = order.customer.city && order.customer.city !== "À confirmer" ? order.customer.city : "";
  await Promise.allSettled([
    sendOrderToGoogleSheet({
      reference: order.reference,
      createdAt: order.createdAt,
      fullName: order.customer.fullName,
      phone: order.customer.phone,
      city: order.customer.city,
      address: order.customer.address,
      addressDetails: order.addressDetails,
      items: order.items.map((it) => ({
        productName: it.productName,
        quantity: it.quantity,
        unitPrice: it.unitPrice,
        total: it.total,
        isUpsell: it.isUpsell
      })),
      subtotal: order.subtotal,
      discountTotal: order.discountTotal,
      total: order.total,
      notes: order.notes,
      utmSource: order.utmSource,
      utmMedium: order.utmMedium,
      utmCampaign: order.utmCampaign,
      utmContent: order.utmContent,
      utmTerm: order.utmTerm,
      status
    }),
    syncOrderToSanadokom({
      reference: order.reference,
      customerName: order.customer.fullName,
      customerPhone: order.customer.phone,
      previousPhone: previousPhone && previousPhone !== order.customer.phone ? previousPhone : null,
      customerCity: city,
      customerAddress: [order.customer.address, order.addressDetails].filter(Boolean).join(" - "),
      customerNote: [`Réf. site: ${order.reference}`, order.notes].filter(Boolean).join(" | "),
      totalAmount: order.total,
      items: order.items.map((it) => ({
        sku: it.sku,
        productName: it.productName,
        productId: it.productId,
        quantity: it.quantity,
        unitPrice: it.unitPrice
      })),
      source: "Rovanx Store",
      utmSource: order.utmSource,
      utmCampaign: order.utmCampaign
    })
  ]);
}
