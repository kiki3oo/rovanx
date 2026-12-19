import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { ensureCatalogSynced } from "@/lib/catalog-sync";
import { getProductVisual } from "@/lib/product-visuals";
import { UpsellDecision } from "@/components/store/upsell-decision";
import { hasOrderAccess } from "@/lib/order-access";

const UPSELL_COPY: Record<
  string,
  { headlineAr: string; headlineFr: string; descAr: string; descFr: string; defaultUpsellPrice: number }
> = {
  "rovanx-control-oil": {
    defaultUpsellPrice: 149,
    headlineAr: "عرض VIP حصري: أضف زيت التدليك Control Flow بـ 149 درهم فقط (عوض 249 درهم)",
    headlineFr: "Offre VIP Exclusive : Ajoutez l'huile de massage Control Flow pour 149 DH seulement (au lieu de 249 DH)",
    descAr:
      "كمّل الروتين ديالك: زيت تدليك بزيوت نباتية كيعطي إحساس بالدفء والراحة. للاستعمال الخارجي، فنفس الطرد السري.",
    descFr:
      "Complétez votre rituel : une huile de massage aux huiles végétales pour une sensation de chaleur et de confort. Usage externe, dans le même colis discret."
  },
  "rovanx-vitality-60": {
    defaultUpsellPrice: 199,
    headlineAr: "عرض VIP حصري: أضف كبسولات Vitality Ultra (60 كبسولة) بـ 199 درهم فقط (عوض 299 درهم)",
    headlineFr: "Offre VIP Exclusive : Ajoutez Vitality Ultra (60 gélules) pour 199 DH seulement (au lieu de 299 DH)",
    descAr:
      "زيد Vitality Ultra (ماكا + جينسنغ أحمر + فيتامينات B) لدعم الطاقة والحيوية، بتخفيض 100 درهم وفنفس الطرد السري.",
    descFr:
      "Ajoutez Vitality Ultra (maca + ginseng rouge + vitamines B) pour soutenir énergie et vitalité, avec 100 DH de réduction dans le même colis discret."
  },
  "rovanx-maca-max": {
    defaultUpsellPrice: 179,
    headlineAr: "عرض VIP حصري: أضف Royal Force بـ 179 درهم فقط (عوض 299 درهم)",
    headlineFr: "Offre VIP Exclusive : Ajoutez Royal Force pour 179 DH seulement (au lieu de 299 DH)",
    descAr:
      "زيد Royal Force: 400 ملغ تونغكات علي و200 ملغ جينسنغ فالجرعة، نبتة الرجال التقليدية فآسيا.",
    descFr:
      "Ajoutez Royal Force : 400 mg de tongkat ali et 200 mg de ginseng par dose, la plante traditionnelle des hommes en Asie."
  },
  "rovanx-ginseng": {
    defaultUpsellPrice: 169,
    headlineAr: "عرض VIP حصري: أضف Testo Drive بـ 169 درهم فقط (عوض 249 درهم)",
    headlineFr: "Offre VIP Exclusive : Ajoutez Testo Drive pour 169 DH seulement (au lieu de 249 DH)",
    descAr:
      "زيد Testo Drive: جينسنغ أحمر كوري، جينسنغ سيبيري وروديولا، للطاقة والتركيز ومقاومة العيا.",
    descFr:
      "Ajoutez Testo Drive : ginseng rouge coréen, ginseng de Sibérie et rhodiola, pour l'énergie, la concentration et face à la fatigue."
  }
};

export default async function UpsellPage({ params }: { params: Promise<{ orderId: string }> }) {
  await ensureCatalogSynced();
  const { orderId } = await params;
  if (!(await hasOrderAccess(orderId))) notFound();
  const order = await prisma.order.findUnique({ where: { id: orderId }, include: { items: true } });
  if (!order) notFound();

  const sourceProductIds = order.items.map((item) => item.productId);
  const rule = await prisma.upsellRule.findFirst({
    where: {
      enabled: true,
      sourceProductId: { in: sourceProductIds },
      offeredProductId: { notIn: sourceProductIds },
      offeredProduct: { active: true }
    },
    include: { offeredProduct: true },
    orderBy: [{ priority: "desc" }, { createdAt: "asc" }]
  });

  if (!rule) {
    redirect(`/order/${order.reference}`);
  }

  const copy = UPSELL_COPY[rule.offeredProduct.slug];
  const price = rule.upsellPrice || copy?.defaultUpsellPrice || rule.offeredProduct.salePrice || rule.offeredProduct.regularPrice;
  const visual = getProductVisual(rule.offeredProduct.slug);

  return (
    <section className="relative min-h-[85vh] bg-[#12141a] text-white overflow-hidden py-10 md:py-16">
      <div className="pointer-events-none absolute -top-40 right-1/4 h-96 w-96 rounded-full bg-bronze-500/10 blur-3xl" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-bronze-500/70 to-transparent" />
      <div className="container relative z-10">
        <UpsellDecision
          orderId={order.id}
          reference={order.reference}
          offeredProduct={{
            id: rule.offeredProduct.id,
            name: rule.offeredProduct.name,
            slug: rule.offeredProduct.slug,
            regularPrice: rule.offeredProduct.regularPrice,
            imageSrc: visual?.src || "/products/rovanx-vitality-60.webp?v=3"
          }}
          upsellPrice={price}
          headlineAr={copy?.headlineAr || rule.headline}
          headlineFr={copy?.headlineFr || `Offre VIP : Ajoutez ${rule.offeredProduct.name} à votre colis`}
          descAr={copy?.descAr || rule.description}
          descFr={copy?.descFr || "Profitez d'un tarif préférentiel unique ajouté directement dans votre colis discret sans frais de livraison supplémentaires."}
        />
      </div>
    </section>
  );
}
