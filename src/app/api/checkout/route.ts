import { NextResponse, after } from "next/server";
import { prisma } from "@/lib/db";
import { checkoutSchema } from "@/lib/validators";
import { normalizeMoroccanPhone } from "@/lib/phone";
import { calculateTierDiscount } from "@/lib/pricing-tiers";
import { sendOrderToGoogleSheet } from "@/lib/google-sheets";
import { sendOrderToSanadokom } from "@/lib/sanadokom";
import { randomBytes } from "node:crypto";
import { matchesBundle, validBumpPrice } from "@/lib/checkout-offers";
import { grantOrderAccess } from "@/lib/order-access";

type IpRecord = {
  phones: Set<string>;
  timestamps: number[];
};

const ipRateMap = new Map<string, IpRecord>();
const IP_WINDOW_MS = 60 * 60 * 1000; // 1 hour
const MAX_DISTINCT_PHONES_PER_IP = 2;
const MAX_ATTEMPTS_PER_IP = 8;

function readCookie(header: string | null, name: string) {
  if (!header) return null;
  const part = header.split(";").map((p) => p.trim()).find((p) => p.startsWith(`${name}=`));
  if (!part) return null;
  try {
    return decodeURIComponent(part.slice(name.length + 1));
  } catch {
    return null;
  }
}

function getClientIp(request: Request): string {
  const cfConnectingIp = request.headers.get("cf-connecting-ip");
  if (cfConnectingIp) {
    return cfConnectingIp.trim();
  }
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function checkIpRateLimit(ip: string, phoneNorm: string): boolean {
  if (!ip || ip === "unknown" || ip === "127.0.0.1" || ip === "::1") {
    return true;
  }
  const now = Date.now();
  const record = ipRateMap.get(ip) || { phones: new Set<string>(), timestamps: [] };
  record.timestamps = record.timestamps.filter((t) => now - t < IP_WINDOW_MS);

  if (record.timestamps.length >= MAX_ATTEMPTS_PER_IP) {
    return false;
  }
  if (!record.phones.has(phoneNorm) && record.phones.size >= MAX_DISTINCT_PHONES_PER_IP) {
    return false;
  }

  record.timestamps.push(now);
  record.phones.add(phoneNorm);
  ipRateMap.set(ip, record);
  return true;
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Layer 1: Invisible Honeypot Trap against bots
  if (typeof body?.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json(
      { error: "تم رفض الطلب تلقائياً / Requête bloquée" },
      { status: 400 }
    );
  }

  // Layer 2: Speed-Trap against automated scripts (< 1.5s fill time)
  if (
    typeof body?.formRenderedAt === "number" &&
    body.formRenderedAt > 0 &&
    Date.now() - body.formRenderedAt < 1500
  ) {
    return NextResponse.json(
      {
        error:
          "يرجى التأكد من معلوماتك والمحاولة مرة أخرى / Veuillez vérifier vos informations et réessayer"
      },
      { status: 400 }
    );
  }

  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid checkout" },
      { status: 400 }
    );
  }

  const phoneNorm = normalizeMoroccanPhone(parsed.data.phone);
  const clientIp = getClientIp(request);

  // Layer 3: IP Rate Limiting (blocks spam with multiple fake phone numbers from same device/IP)
  if (!checkIpRateLimit(clientIp, phoneNorm)) {
    return NextResponse.json(
      {
        error:
          "لقد قمت بإرسال عدة طلبات مؤخراً. سنتصل بك قريباً لتأكيد طلبك أو تواصل معنا عبر واتساب / Vous avez déjà envoyé plusieurs commandes récemment."
      },
      { status: 429 }
    );
  }

  // Layer 4: Blacklist & Multi-Order Rules (Allow 1, 2, 3 -> Block 4+)
  const existingCustomer = await prisma.customer.findUnique({
    where: { phoneNorm },
    include: {
      orders: {
        orderBy: { createdAt: "desc" },
        take: 10,
        include: { items: true }
      }
    }
  });

  let multiOrderIndex = 1; // 1 = primary order, 2 = 2nd order, 3 = 3rd order

  if (existingCustomer) {
    // Check if customer has been marked as FAKE / BLACKLIST in any previous order notes
    const isBlacklisted = existingCustomer.orders.some((o) =>
      /(^|[^\p{L}])(fake|blacklist|spam|faux|bloque|bloqué)(?![\p{L}])/iu.test(o.notes || "")
    );
    if (isBlacklisted) {
      return NextResponse.json(
        {
          error:
            "تعذر تسجيل الطلب بهذا الرقم، يرجى التواصل معنا مباشرة عبر واتساب / Impossible de valider avec ce numéro, contactez-nous sur WhatsApp."
        },
        { status: 403 }
      );
    }

    // Accidental double-click guard (within 10 seconds)
    const tenSecondsAgo = new Date(Date.now() - 10 * 1000);
    const accidentalDoubleClickOrder = existingCustomer.orders.find(
      (o) => o.status === "NEW" && o.createdAt >= tenSecondsAgo
    );
    if (accidentalDoubleClickOrder) {
      return grantOrderAccess(NextResponse.json({
        orderId: accidentalDoubleClickOrder.id,
        reference: accidentalDoubleClickOrder.reference,
        upsellUrl: `/order/${accidentalDoubleClickOrder.reference}`,
        deduplicated: true
      }), accidentalDoubleClickOrder.id);
    }

    // Count active orders placed in the last 24 hours
    const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const activeRecentOrders = existingCustomer.orders.filter(
      (o) => o.status !== "CANCELLED" && o.createdAt >= twentyFourHoursAgo
    );

    // Block on the 4th order or more!
    if (activeRecentOrders.length >= 3) {
      return NextResponse.json(
        {
          error:
            "لديك بالفعل 3 طلبات قيد المعالجة اليوم بهذا الرقم. إذا كنت ترغب في إضافة منتج آخر أو تعديل طلبك، يرجى التواصل معنا مباشرة عبر واتساب / Vous avez déjà 3 commandes en cours aujourd'hui avec ce numéro. Contactez-nous sur WhatsApp pour modifier votre commande."
        },
        { status: 429 }
      );
    }

    multiOrderIndex = activeRecentOrders.length + 1;
  }

  const productIds = parsed.data.items.map((item) => item.productId);
  if (new Set(productIds).size !== productIds.length) {
    return NextResponse.json({ error: "Produit en double" }, { status: 400 });
  }
  const products = await prisma.product.findMany({ where: { id: { in: productIds }, active: true } });
  if (products.length !== productIds.length) {
    return NextResponse.json({ error: "Produit invalide" }, { status: 400 });
  }

  const productById = Object.fromEntries(products.map((product) => [product.id, product]));
  const items = parsed.data.items.map((item) => {
    const product = productById[item.productId];
    const unitPrice = product.salePrice || product.regularPrice;
    return {
      product,
      quantity: item.quantity,
      unitPrice,
      isBump: Boolean(item.isBump),
      total: unitPrice * item.quantity
    };
  });
  const subtotal = items.reduce((sum, item) => sum + item.total, 0);

  let discountTotal = 0;
  const notesList: string[] = [];
  if (multiOrderIndex > 1) {
    notesList.push(`[MULTI_ORDER #${multiOrderIndex}]`);
  }
  if (parsed.data.notes) notesList.push(parsed.data.notes);

  if (parsed.data.bundleSlug) {
    const bundle = await prisma.bundle.findUnique({
      where: { slug: parsed.data.bundleSlug },
      include: { items: true }
    });
    if (!bundle?.active || !matchesBundle(items, bundle.items)) {
      return NextResponse.json({ error: "Pack invalide" }, { status: 400 });
    }
    if (bundle.bundlePrice < subtotal) {
      discountTotal = subtotal - bundle.bundlePrice;
      notesList.push(`Pack: ${bundle.name} (${bundle.bundlePrice} DH)`);
    }
  } else {
    const hasBump = items.some((item) => item.isBump);
    const bumpPrice = hasBump ? validBumpPrice(items) : null;
    if (hasBump && bumpPrice === null) {
      return NextResponse.json({ error: "Offre invalide" }, { status: 400 });
    }
    for (const item of items) {
      if (item.isBump && bumpPrice !== null) {
        const targetBumpPrice = bumpPrice;
        if (item.unitPrice > targetBumpPrice) {
          const bumpDiscount = (item.unitPrice - targetBumpPrice) * item.quantity;
          discountTotal += bumpDiscount;
          notesList.push(`Order Bump: ${item.product.name} à ${targetBumpPrice} DH (-${bumpDiscount} DH)`);
        }
      } else {
        const calc = calculateTierDiscount(item.product.slug, item.unitPrice, item.quantity);
        if (calc.discount > 0) {
          discountTotal += calc.discount;
          notesList.push(`${item.product.name} - ${calc.packNote}`);
        }
      }
    }
  }

  const finalTotal = Math.max(0, subtotal - discountTotal);
  const combinedNotes = notesList.filter(Boolean).join(" | ") || undefined;
  const randomSuffix = randomBytes(12).toString("hex").toUpperCase();
  const reference = `ROV-${Date.now().toString(36).toUpperCase()}-${randomSuffix}`;

  const order = await prisma.$transaction(async (tx) => {
    const customer = await tx.customer.upsert({
      where: { phoneNorm },
      update: {
        fullName: parsed.data.fullName.trim(),
        phone: parsed.data.phone,
        city: parsed.data.city || "À confirmer",
        address: parsed.data.address.trim()
      },
      create: {
        fullName: parsed.data.fullName.trim(),
        phone: parsed.data.phone,
        phoneNorm,
        city: parsed.data.city || "À confirmer",
        address: parsed.data.address.trim()
      }
    });

    const created = await tx.order.create({
      data: {
        reference,
        customerId: customer.id,
        subtotal,
        discountTotal,
        total: finalTotal,
        addressDetails: parsed.data.addressDetails,
        notes: combinedNotes,
        utmSource: parsed.data.utmSource,
        utmMedium: parsed.data.utmMedium,
        utmCampaign: parsed.data.utmCampaign,
        utmContent: parsed.data.utmContent,
        utmTerm: parsed.data.utmTerm,
        landingPage: parsed.data.landingPage,
        referrer: parsed.data.referrer,
        items: {
          create: items.map((item) => ({
            productId: item.product.id,
            productName: item.product.name,
            sku: item.product.sku,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
            total: item.total
          }))
        },
        statusHistory: {
          create: {
            to: "NEW",
            note:
              multiOrderIndex > 1
                ? `Multi-commande #${multiOrderIndex} créée par le même numéro`
                : "Order created from COD checkout"
          }
        }
      },
      include: { items: true }
    });
    return created;
  });

  // Push the order to Google Sheet and Sanadokom after the response is sent:
  // the customer no longer waits for them.
  const cookieHeader = request.headers.get("cookie");
  const sanadokomCity = parsed.data.city && parsed.data.city !== "À confirmer" ? parsed.data.city : "";
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/$/, "");
  const landing = parsed.data.landingPage;
  const sourceUrl =
    landing && /^https?:\/\//i.test(landing)
      ? landing
      : landing?.startsWith("/") && siteUrl
        ? `${siteUrl}${landing}`
        : siteUrl || null;

  after(async () => {
    await Promise.allSettled([
      sendOrderToGoogleSheet({
        reference: order.reference,
        createdAt: order.createdAt,
        fullName: parsed.data.fullName,
        phone: parsed.data.phone,
        city: parsed.data.city || "À confirmer",
        address: parsed.data.address,
        addressDetails: parsed.data.addressDetails,
        items: items.map((it) => ({
          productName: it.product.name,
          quantity: it.quantity,
          unitPrice: it.unitPrice,
          total: it.total,
          isBump: it.isBump
        })),
        subtotal,
        discountTotal,
        total: finalTotal,
        notes: combinedNotes,
        utmSource: parsed.data.utmSource,
        utmMedium: parsed.data.utmMedium,
        utmCampaign: parsed.data.utmCampaign,
        utmContent: parsed.data.utmContent,
        utmTerm: parsed.data.utmTerm,
        status: multiOrderIndex > 1 ? `MULTI_${multiOrderIndex}` : "NEW"
      }),
      sendOrderToSanadokom({
        customerName: parsed.data.fullName,
        customerPhone: parsed.data.phone,
        customerCity: sanadokomCity,
        customerAddress: [parsed.data.address, parsed.data.addressDetails].filter(Boolean).join(" - "),
        customerNote: [`Réf. site: ${order.reference}`, combinedNotes].filter(Boolean).join(" | "),
        totalAmount: finalTotal,
        items: items.map((it) => ({
          sku: it.product.sku,
          productName: it.product.name,
          productId: it.product.id,
          quantity: it.quantity,
          unitPrice: it.unitPrice
        })),
        source: "Rovanx Store",
        utmSource: parsed.data.utmSource,
        utmCampaign: parsed.data.utmCampaign,
        utmContent: parsed.data.utmContent,
        utmTerm: parsed.data.utmTerm,
        reference: order.reference,
        eventId: order.reference,
        fbp: readCookie(cookieHeader, "_fbp"),
        fbc: readCookie(cookieHeader, "_fbc"),
        clientIpAddress: clientIp !== "unknown" ? clientIp : null,
        clientUserAgent: request.headers.get("user-agent"),
        sourceUrl
      })
    ]);
  });

  const sourceProductIds = order.items.map((item) => item.productId);
  const rule = await prisma.upsellRule.findFirst({
    where: {
      enabled: true,
      sourceProductId: { in: sourceProductIds },
      offeredProductId: { notIn: sourceProductIds },
      offeredProduct: { active: true }
    },
    orderBy: [{ priority: "desc" }, { createdAt: "asc" }]
  });

  return grantOrderAccess(NextResponse.json({
    orderId: order.id,
    reference: order.reference,
    multiOrderIndex,
    upsellUrl:
      multiOrderIndex > 1 || !rule ? `/order/${order.reference}` : `/upsell/${order.id}`
  }), order.id);
}
