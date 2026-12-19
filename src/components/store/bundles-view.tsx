"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  CheckCircle2,
  Lock,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Truck
} from "lucide-react";
import { Money } from "@/components/store/money";
import { usePreferences } from "@/components/store/preferences-provider";
import { BundleCodForm, BundleItemData } from "@/components/store/bundle-cod-form";
import { getProductVisual } from "@/lib/product-visuals";

type RawBundle = {
  id: string;
  name: string;
  slug: string;
  bundlePrice: number;
  regularCombinedPrice: number;
  description: string;
  items: {
    product: {
      id: string;
      name: string;
      slug: string;
    };
    quantity: number;
  }[];
};

const BUNDLE_IMAGES: Record<string, { ar?: string; default: string }> = {
  "rovanx-pack-puissance": {
    ar: "/products/rovanx-pack-puissance-ar.webp?v=6",
    default: "/products/rovanx-pack-puissance-fr.webp?v=6"
  },
  "rovanx-men-pack": {
    ar: "/products/rovanx-men-pack-ar.webp?v=4",
    default: "/products/rovanx-men-pack-fr.webp?v=4"
  },
  "rovanx-men-plus-pack": {
    ar: "/products/rovanx-men-plus-pack-ar.webp?v=7",
    default: "/products/rovanx-men-plus-pack-fr.webp?v=7"
  },
  "rovanx-prostate-energie-pack": {
    ar: "/products/rovanx-prostate-energie-pack-ar.webp?v=5",
    default: "/products/rovanx-prostate-energie-pack-fr.webp?v=5"
  }
};

function getBundleImage(slug: string, isArabic: boolean): string {
  const item = BUNDLE_IMAGES[slug];
  if (!item) return `/products/${slug}.webp?v=3`;
  return (isArabic && item.ar) ? item.ar : item.default;
}

const BUNDLE_MULTILINGUAL: Record<
  string,
  {
    nameAr: string;
    nameFr: string;
    nameEn: string;
    badgeAr: string;
    badgeFr: string;
    badgeEn: string;
    badgeColor: string;
    descAr: string;
    descFr: string;
    descEn: string;
    highlightsAr: string[];
    highlightsFr: string[];
    highlightsEn: string[];
  }
> = {
  "rovanx-pack-puissance": {
    nameAr: "Pack Puissance & Contrôle",
    nameFr: "Pack Puissance & Contrôle",
    nameEn: "Power & Control Pack",
    badgeAr: "⭐ الأكثر طلباً",
    badgeFr: "⭐ Meilleure vente",
    badgeEn: "⭐ Best-seller",
    badgeColor: "bg-gradient-to-r from-amber-500/25 via-amber-400/20 to-amber-500/25 text-amber-300 border border-amber-400/80 font-black shadow-sm shadow-amber-500/10",
    descAr: "الباك الكامل: كبسولات Vitality Ultra (ماكا + جينسنغ أحمر) للطاقة والحيوية + زيت التدليك Control Flow للعناية والراحة.",
    descFr: "Le pack complet : gélules Vitality Ultra (maca + ginseng rouge) pour l'énergie et la vitalité + huile de massage Control Flow pour le soin et le confort.",
    descEn: "The complete pack: Vitality Ultra capsules (maca + red ginseng) for energy and vitality + Control Flow massage oil for care and comfort.",
    highlightsAr: [
      "Vitality Ultra: ماكا، جينسنغ أحمر وفيتامينات B (60 كبسولة)",
      "Control Flow: زيت تدليك بزيوت نباتية (60 مل)",
      "توفير 100 درهم على الثمن ديال المنتوجات بوحدهم"
    ],
    highlightsFr: [
      "Vitality Ultra : maca, ginseng rouge et vitamines B (60 gélules)",
      "Control Flow : huile de massage aux huiles végétales (60 ml)",
      "100 DH d'économie par rapport aux produits achetés séparément"
    ],
    highlightsEn: [
      "Vitality Ultra: maca, red ginseng and B vitamins (60 capsules)",
      "Control Flow: plant-oil massage oil (60 ml)",
      "Save 100 DH compared with buying separately"
    ]
  },
  "rovanx-men-pack": {
    nameAr: "Men Pack",
    nameFr: "Men Pack",
    nameEn: "Men Pack",
    badgeAr: "👑 الثنائي الملكي",
    badgeFr: "👑 Duo royal",
    badgeEn: "👑 Royal duo",
    badgeColor: "bg-gradient-to-r from-amber-500/15 to-bronze-500/20 text-amber-300 border border-amber-500/30",
    descAr: "الثنائي: Vitality Ultra (ماكا + جينسنغ أحمر) + Royal Force (تونغكات علي + جينسنغ) لدعم الطاقة والحيوية.",
    descFr: "Le duo : Vitality Ultra (maca + ginseng rouge) + Royal Force (tongkat ali + ginseng) pour soutenir énergie et vitalité.",
    descEn: "The duo: Vitality Ultra (maca + red ginseng) + Royal Force (tongkat ali + ginseng) to support energy and vitality.",
    highlightsAr: [
      "Vitality Ultra: ماكا وجينسنغ أحمر وفيتامينات B",
      "Royal Force: 400 ملغ تونغكات علي و200 ملغ جينسنغ فالجرعة",
      "توفير 130 درهم"
    ],
    highlightsFr: [
      "Vitality Ultra : maca, ginseng rouge et vitamines B",
      "Royal Force : 400 mg de tongkat ali et 200 mg de ginseng par dose",
      "130 DH d'économie"
    ],
    highlightsEn: [
      "Vitality Ultra: maca, red ginseng and B vitamins",
      "Royal Force: 400 mg tongkat ali and 200 mg ginseng per dose",
      "Save 130 DH"
    ]
  },
  "rovanx-men-plus-pack": {
    nameAr: "Men Plus Pack",
    nameFr: "Men Plus Pack",
    nameEn: "Men Plus Pack",
    badgeAr: "🏆 الباك الكامل (3 في 1)",
    badgeFr: "🏆 Pack complet (3-en-1)",
    badgeEn: "🏆 Complete pack (3-in-1)",
    badgeColor: "bg-gradient-to-r from-emerald-500/15 to-teal-500/20 text-emerald-300 border border-emerald-500/30",
    descAr: "الباك الملكي 3 في 1: الماكا، التونغكات علي والجينسنغ لدعم الطاقة والحيوية والتركيز طول النهار.",
    descFr: "Le pack royal 3-en-1 : maca, tongkat ali et ginseng pour soutenir énergie, vitalité et concentration au quotidien.",
    descEn: "The royal 3-in-1 pack: maca, tongkat ali and ginseng to support energy, vitality and focus every day.",
    highlightsAr: [
      "Vitality Ultra + Royal Force + Testo Drive",
      "ماكا، تونغكات علي، 3 أنواع ديال الجينسنغ وروديولا",
      "توفير 200 درهم"
    ],
    highlightsFr: [
      "Vitality Ultra + Royal Force + Testo Drive",
      "Maca, tongkat ali, trois ginsengs et rhodiola",
      "200 DH d'économie"
    ],
    highlightsEn: [
      "Vitality Ultra + Royal Force + Testo Drive",
      "Maca, tongkat ali, three ginsengs and rhodiola",
      "Save 200 DH"
    ]
  },
  "rovanx-prostate-energie-pack": {
    nameAr: "Pack Santé Prostate & Énergie",
    nameFr: "Pack Santé Prostate & Énergie",
    nameEn: "Prostate & Vitality Pack",
    badgeAr: "🌿 البروستاتا والطاقة",
    badgeFr: "🌿 Prostate & énergie",
    badgeEn: "🌿 Prostate & energy",
    badgeColor: "bg-gradient-to-r from-blue-500/15 to-cyan-500/20 text-cyan-300 border border-blue-500/30",
    descAr: "Prosta Guard (شراب 125 مل) لدعم صحة البروستاتا وراحة المسالك البولية + Testo Drive (جينسنغ + روديولا) للطاقة طول النهار.",
    descFr: "Prosta Guard (sirop 125 ml) pour le bien-être de la prostate et le confort urinaire + Testo Drive (ginseng + rhodiola) pour l'énergie au quotidien.",
    descEn: "Prosta Guard (125 ml syrup) for prostate wellbeing and urinary comfort + Testo Drive (ginseng + rhodiola) for everyday energy.",
    highlightsAr: [
      "Prosta Guard: Saw Palmetto، بيجيوم، يقطين، زنك وسيلينيوم",
      "Testo Drive: جينسنغ أحمر كوري، جينسنغ سيبيري وروديولا",
      "روتين يومي بسيط للرجال بعد الأربعين"
    ],
    highlightsFr: [
      "Prosta Guard : saw palmetto, pygeum, courge, zinc et sélénium",
      "Testo Drive : ginseng rouge coréen, ginseng de Sibérie et rhodiola",
      "Un rituel simple pour l'homme après 40 ans"
    ],
    highlightsEn: [
      "Prosta Guard: saw palmetto, pygeum, pumpkin, zinc and selenium",
      "Testo Drive: Korean red ginseng, Siberian ginseng and rhodiola",
      "A simple daily routine for men over 40"
    ]
  }
};

export function BundlesView({ bundles }: { bundles: RawBundle[] }) {
  const { locale } = usePreferences();
  const isArabic = locale === "ar";
  const isEnglish = locale === "en";

  const [selectedPackSlug, setSelectedPackSlug] = useState<string>("rovanx-pack-puissance");

  // Format bundle items for the COD form
  const bundlesData: BundleItemData[] = bundles.map((b) => {
    const multi = BUNDLE_MULTILINGUAL[b.slug];
    const name = isArabic ? multi?.nameAr || b.name : isEnglish ? multi?.nameEn || b.name : multi?.nameFr || b.name;
    const description = isArabic
      ? multi?.descAr || b.description
      : isEnglish
        ? multi?.descEn || b.description
        : multi?.descFr || b.description;
    const badge = isArabic ? multi?.badgeAr : isEnglish ? multi?.badgeEn : multi?.badgeFr;

    return {
      id: b.id,
      name,
      slug: b.slug,
      bundlePrice: b.bundlePrice,
      regularCombinedPrice: b.regularCombinedPrice,
      description,
      badge,
      image: getBundleImage(b.slug, isArabic),
      items: b.items.map((it) => ({
        productId: it.product.id,
        productName: it.product.name,
        productSlug: it.product.slug,
        quantity: it.quantity
      }))
    };
  });

  return (
    <div className="relative min-h-screen bg-[#0e1015] text-white">
      {/* 1. HERO HEADER */}
      <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-[#180a0f] via-[#12141a] to-[#0e1015] py-14 md:py-20">
        <div className="pointer-events-none absolute -top-40 right-1/4 h-96 w-96 rounded-full bg-amber-500/10 blur-3xl" />
        <div className="pointer-events-none absolute top-1/2 left-0 h-96 w-96 rounded-full bg-bronze-500/10 blur-3xl" />

        <div className="container relative z-10 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs font-black text-amber-300">
            <Sparkles size={15} />
            <span>
              {isArabic
                ? "باقات وعروض التوفير الحصرية (ROVANX المغرب)"
                : isEnglish
                  ? "Exclusive Packs & Best Value Offers (ROVANX)"
                  : "Packs Exclusifs & Meilleures Offres (ROVANX Maroc)"}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-black text-white sm:text-5xl lg:text-6xl tracking-tight">
            {isArabic
              ? "باقات القوة والنتائج المضاعفة"
              : isEnglish
                ? "Power Packs & Multiplied Results"
                : "Packs Puissance & Résultats Multipliés"}
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base text-white/75 sm:text-lg leading-relaxed">
            {isArabic
              ? "باقات كتجمع منتوجات كيكمّلو بعضهم، مع توفير حتى 200 درهم، طرد سري والدفع عند الاستلام."
              : isEnglish
                ? "Packs that combine complementary products, with up to 200 DH savings, discreet delivery and cash on delivery."
                : "Des packs qui associent des produits complémentaires, avec jusqu'à 200 DH d'économie, colis discret et paiement à la livraison."}
          </p>

          {/* 3 Reassurance Pillars */}
          <div className="mx-auto mt-8 grid max-w-3xl grid-cols-3 gap-3">
            <div className="flex flex-col items-center gap-1 rounded-xl border border-white/10 bg-white/[0.03] p-3 backdrop-blur-md">
              <Truck size={22} className="text-amber-400" />
              <span className="text-xs font-black text-white sm:text-sm">
                {isArabic ? "توصيل مجاني 0 DH" : isEnglish ? "Free Delivery 0 DH" : "Livraison Gratuite 0 DH"}
              </span>
              <span className="text-[10px] text-white/60">
                {isArabic ? "24 إلى 48 ساعة" : isEnglish ? "24 to 48 hours" : "24 à 48 heures"}
              </span>
            </div>
            <div className="flex flex-col items-center gap-1 rounded-xl border border-white/10 bg-white/[0.03] p-3 backdrop-blur-md">
              <Lock size={22} className="text-amber-400" />
              <span className="text-xs font-black text-white sm:text-sm">
                {isArabic ? "تغليف سري 100%" : isEnglish ? "100% Discreet Parcel" : "Colis 100% Anonyme"}
              </span>
              <span className="text-[10px] text-white/60">
                {isArabic ? "طرد محايد بدون إحراج" : isEnglish ? "Neutral sealed packaging" : "Emballage neutre sans mention"}
              </span>
            </div>
            <div className="flex flex-col items-center gap-1 rounded-xl border border-white/10 bg-white/[0.03] p-3 backdrop-blur-md">
              <ShieldCheck size={22} className="text-emerald-400" />
              <span className="text-xs font-black text-white sm:text-sm">
                {isArabic ? "معاينة قبل الدفع" : isEnglish ? "Check before paying" : "Vérifiez avant de payer"}
              </span>
              <span className="text-[10px] text-white/60">
                {isArabic ? "افحص أمانتك مع الموزع" : isEnglish ? "Inspect with courier" : "Inspectez avec le livreur"}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PACKS CARDS GRID */}
      <section className="section py-14">
        <div className="container">
          <div className="mb-10 text-center">
            <span className="badge border-white/10 bg-white/5 text-xs font-bold text-amber-400">
              {isArabic
                ? "اختر الباقة الأنسب لاحتياجك"
                : isEnglish
                  ? "Choose the best pack for your needs"
                  : "Choisissez la formule idéale pour vous"}
            </span>
            <h2 className="mt-2 text-2xl font-black text-white sm:text-4xl">
              {isArabic ? "باقات ROVANX المتكاملة" : isEnglish ? "ROVANX Complete Packs" : "Les Packs Complets ROVANX"}
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {bundles.map((bundle) => {
              const multi = BUNDLE_MULTILINGUAL[bundle.slug];
              const title = isArabic ? multi?.nameAr || bundle.name : isEnglish ? multi?.nameEn || bundle.name : multi?.nameFr || bundle.name;
              const badgeText = isArabic ? multi?.badgeAr : isEnglish ? multi?.badgeEn : multi?.badgeFr;
              const desc = isArabic ? multi?.descAr || bundle.description : isEnglish ? multi?.descEn || bundle.description : multi?.descFr || bundle.description;
              const highlights = isArabic ? multi?.highlightsAr : isEnglish ? multi?.highlightsEn : multi?.highlightsFr || [];

              const savings = bundle.regularCombinedPrice - bundle.bundlePrice;
              const isBestSeller = bundle.slug === "rovanx-pack-puissance";

              return (
                <article
                  key={bundle.id}
                  className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border-2 p-6 transition-all duration-300 hover:-translate-y-1 backdrop-blur-xl ${
                    isBestSeller
                      ? "border-amber-400 bg-gradient-to-b from-[#241419]/90 via-[#181a22]/80 to-[#12141a]/90 shadow-2xl shadow-amber-500/10 ring-2 ring-amber-400/30"
                      : "border-white/10 bg-white/[0.03] hover:border-amber-500/40 hover:bg-white/[0.06] shadow-xl"
                  }`}
                >
                  <div>
                    {/* Badge */}
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-black ${
                          multi?.badgeColor || "bg-white/10 text-white"
                        }`}
                      >
                        {badgeText || (isArabic ? "باقة توفير مميزة" : "Pack Avantage")}
                      </span>
                      {savings > 0 ? (
                        <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-black text-emerald-300">
                          {isArabic ? `وفر ${savings} DH` : isEnglish ? `Save ${savings} DH` : `-${savings} DH`}
                        </span>
                      ) : null}
                    </div>

                    {/* Unified Professional Packshot */}
                    <div className="relative mb-5 aspect-square w-full overflow-hidden rounded-2xl border border-white/10 bg-black/40 shadow-xl group-hover:border-amber-500/40 transition-all duration-300">
                      <img
                        src={getBundleImage(bundle.slug, isArabic)}
                        alt={title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0e1015]/70 via-transparent to-transparent" />
                    </div>

                    <h3 className="text-2xl font-black text-white group-hover:text-amber-400 transition-colors">
                      {title}
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed text-white/70">
                      {desc}
                    </p>

                    {/* What's inside */}
                    <div className="mt-4 space-y-2 border-t border-white/10 pt-4">
                      <p className="text-xs font-black uppercase text-amber-300">
                        {isArabic ? "مكونات ومزايا الباقة:" : isEnglish ? "What's included:" : "Composition & Bénéfices :"}
                      </p>
                      <ul className="space-y-2 text-xs text-white/85">
                        {highlights && highlights.length > 0
                          ? highlights.map((h, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald-400" />
                                <span>{h}</span>
                              </li>
                            ))
                          : bundle.items.map((it) => (
                              <li key={it.product.id} className="flex items-center gap-2">
                                <CheckCircle2 size={15} className="shrink-0 text-emerald-400" />
                                <span>{it.product.name}</span>
                              </li>
                            ))}
                      </ul>
                    </div>
                  </div>

                  {/* Pricing and CTA */}
                  <div className="mt-6 border-t border-white/10 pt-5">
                    <div className="flex items-baseline justify-between gap-3">
                      <div>
                        <span className="text-xs text-white/60">
                          {isArabic ? "سعر الباقة الإجمالي:" : isEnglish ? "Total pack price:" : "Prix total du pack :"}
                        </span>
                        <div className="flex items-baseline gap-2">
                          <p className="text-3xl font-black text-amber-400">
                            <Money value={bundle.bundlePrice} />
                          </p>
                          <p className="text-sm text-white/40 line-through">
                            <Money value={bundle.regularCombinedPrice} />
                          </p>
                        </div>
                      </div>
                      <span className="rounded bg-emerald-500/20 px-2 py-1 text-[11px] font-black text-emerald-300">
                        {isArabic ? "شحن مجاني 0 DH ✓" : isEnglish ? "Free delivery 0 DH ✓" : "Port gratuit 0 DH ✓"}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedPackSlug(bundle.slug);
                        const form = document.getElementById("bundle-order-form");
                        if (form) form.scrollIntoView({ behavior: "smooth" });
                      }}
                      className={`btn mt-4 flex min-h-12 w-full items-center justify-center gap-2 text-sm font-black uppercase tracking-wider shadow-lg transition-all ${
                        isBestSeller
                          ? "bg-gradient-to-r from-amber-500 to-amber-600 text-black hover:brightness-110"
                          : "btn-primary"
                      }`}
                    >
                      <span>
                        {isArabic ? "اطلب هذه الباقة الآن" : isEnglish ? "Order this Pack" : "Commander ce Pack"}
                      </span>
                      <ArrowDown size={16} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* 3. DIRECT COD ORDER FORM */}
          <BundleCodForm
            bundles={bundlesData}
            selectedSlug={selectedPackSlug}
            onSelectBundle={(slug) => setSelectedPackSlug(slug)}
          />
        </div>
      </section>

      {/* 4. FOOTER TRUST & SATISFACTION GUARANTEES */}
      <section className="section border-t border-white/10 bg-[#12141a] py-14">
        <div className="container max-w-4xl text-center">
          <span className="badge border-emerald-500/30 bg-emerald-500/10 text-xs font-bold text-emerald-300">
            {isArabic ? "السرية وراحة البال" : isEnglish ? "Privacy & peace of mind" : "Discrétion & sérénité"}
          </span>
          <h2 className="mt-3 text-2xl font-black text-white sm:text-3xl">
            {isArabic
              ? "علاش تختار ROVANX؟"
              : isEnglish
                ? "Why choose ROVANX?"
                : "Pourquoi choisir ROVANX ?"}
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3 text-start">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 shadow-lg">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20 text-amber-400 font-bold">
                🔒
              </div>
              <h3 className="mt-3 text-base font-black text-white">
                {isArabic ? "سرية تامة 100%" : isEnglish ? "100% Total Privacy" : "Discrétion Totale 100%"}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-white/70">
                {isArabic
                  ? "طرد كرتوني مسدود بلا اسم المنتج. معلوماتك كتستعمل غير باش نوصلو ليك الطلبية، وما كنبيعوهاش أبداً."
                  : isEnglish
                    ? "Sealed plain parcel with no product name. Your data is only used to deliver your order and is never sold."
                    : "Emballage scellé et anonyme sans aucune mention extérieure. Vos informations personnelles restent strictement confidentielles."}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 shadow-lg">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400 font-bold">
                ✓
              </div>
              <h3 className="mt-3 text-base font-black text-white">
                {isArabic ? "معاينة قبل الدفع" : isEnglish ? "Inspection Before Payment" : "Contrôle Avant Paiement"}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-white/70">
                {isArabic
                  ? "كتشوف الطرد مع الموزع قبل ما تخلّص أي درهم، وتقدر ترفضو بلا ما تخلّص."
                  : isEnglish
                    ? "Check your parcel with the courier before paying, or refuse it and pay nothing."
                    : "Vérifiez votre colis avec le livreur avant de payer, ou refusez-le sans rien payer."}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 shadow-lg">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20 text-amber-400 font-bold">
                🌿
              </div>
              <h3 className="mt-3 text-base font-black text-white">
                {isArabic ? "مكونات واضحة" : isEnglish ? "Clear ingredients" : "Composition claire"}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-white/70">
                {isArabic
                  ? "التركيبة والكميات مكتوبة على كل منتج، وكل منتج فيه التحذيرات ديالو. اقرا العبوة قبل الاستعمال."
                  : isEnglish
                    ? "Every product lists its composition, amounts and precautions. Read the label before use."
                    : "Chaque produit indique sa composition, ses quantités et ses précautions. Lisez l'étiquette avant utilisation."}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
