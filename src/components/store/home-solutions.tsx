"use client";

import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Clock,
  Flame,
  Lock,
  Package,
  ShieldCheck,
  Sparkles,
  Truck
} from "lucide-react";
import { usePreferences } from "@/components/store/preferences-provider";

export function HomeSolutions() {
  const { locale } = usePreferences();
  const isArabic = locale === "ar";

  const solutions = [
    {
      id: "erection-vitality",
      badgeAr: "⚡ الطاقة والحيوية",
      badgeFr: "⚡ Énergie & vitalité",
      titleAr: "رجّع النشاط ديالك",
      titleFr: "Retrouvez votre élan",
      subtitleAr: "للرجال اللي كيحسو بالعيا والضغط وبغاو يرجعو للفورمة ديالهم.",
      subtitleFr: "Pour les hommes fatigués ou stressés qui veulent retrouver la forme.",
      targetAr: "العيا، الضغط، قلة النشاط.",
      targetFr: "Fatigue, stress, manque d'élan.",
      pointsAr: [
        "ماكا وجينسنغ أحمر: نباتات تقليدية للطاقة والحيوية",
        "تونغكات علي: نبتة الرجال التقليدية فآسيا",
        "فيتامينات B كتساهم فتقليل العيا"
      ],
      pointsFr: [
        "Maca et ginseng rouge : plantes traditionnelles de l'énergie",
        "Tongkat ali : la plante traditionnelle des hommes en Asie",
        "Les vitamines B contribuent à réduire la fatigue"
      ],
      recommendedAr: "الحل المقترح: Vitality Ultra / Men Plus Pack",
      recommendedFr: "Recommandé : Vitality Ultra / Men Plus Pack",
      ctaTextAr: "شوف المنتوجات والباكات",
      ctaTextFr: "Voir les produits et packs",
      ctaLink: "/bundles",
      accentBorder: "border-amber-500/40 hover:border-amber-400",
      accentBg: "from-amber-950/20 via-white/[0.03] to-black/40",
      accentBadge: "border-amber-500/30 bg-amber-500/15 text-amber-300",
      icon: Flame,
      iconColor: "text-amber-400 bg-amber-500/15 border-amber-500/30"
    },
    {
      id: "delay-control",
      badgeAr: "💧 الباك الكامل",
      badgeFr: "💧 Le pack complet",
      titleAr: "مكمل + زيت تدليك",
      titleFr: "Complément + huile de massage",
      subtitleAr: "Vitality Ultra للطاقة من الداخل، وControl Flow للعناية والراحة من الخارج.",
      subtitleFr: "Vitality Ultra pour l'énergie de l'intérieur, Control Flow pour le soin et le confort.",
      targetAr: "اللي بغا روتين كامل ديال العناية بالراس.",
      targetFr: "Pour qui veut un rituel de soin complet.",
      pointsAr: [
        "60 كبسولة ماكا وجينسنغ أحمر وفيتامينات B",
        "زيت تدليك 60 مل بزيوت نباتية، كيعطي إحساس بالدفء",
        "توفير 100 درهم، طرد سري والدفع عند الاستلام"
      ],
      pointsFr: [
        "60 gélules maca, ginseng rouge et vitamines B",
        "Huile de massage 60 ml aux huiles végétales, effet chaleur",
        "100 DH d'économie, colis discret, paiement à la livraison"
      ],
      recommendedAr: "الحل المقترح: Pack Puissance & Contrôle (Best-Seller ⭐)",
      recommendedFr: "Recommandé : Pack Puissance & Contrôle (Best-Seller ⭐)",
      ctaTextAr: "شوف الباك",
      ctaTextFr: "Voir le Pack Puissance & Contrôle",
      ctaLink: "/bundles",
      accentBorder: "border-emerald-500/40 hover:border-emerald-400",
      accentBg: "from-emerald-950/20 via-white/[0.03] to-black/40",
      accentBadge: "border-emerald-500/30 bg-emerald-500/15 text-emerald-300",
      icon: Clock,
      iconColor: "text-emerald-400 bg-emerald-500/15 border-emerald-500/30"
    },
    {
      id: "prostate-comfort",
      badgeAr: "🛡️ البروستاتا وراحة المسالك البولية",
      badgeFr: "🛡️ Prostate & confort urinaire",
      titleAr: "راحة البروستات والمسالك البولية",
      titleFr: "Confort Urinaire & Prostate",
      subtitleAr: "للرجال بعد الأربعين اللي بغاو يعتانيو بالبروستاتا ديالهم بشكل طبيعي.",
      subtitleFr: "Pour les hommes de plus de 40 ans qui veulent prendre soin de leur prostate.",
      targetAr: "راحة المسالك البولية بعد الأربعين. فحالة دم، حريق أو صعوبة كبيرة: شوف الطبيب.",
      targetFr: "Confort urinaire après 40 ans. En cas de sang, brûlures ou forte gêne : consultez un médecin.",
      pointsAr: [
        "Saw Palmetto وبيجيوم وبذور اليقطين: نباتات تقليدية للبروستاتا",
        "زنك، سيلينيوم وفيتامين B6",
        "شراب 125 مل: 10 مل مرتين فالنهار"
      ],
      pointsFr: [
        "Saw palmetto, pygeum et graines de courge : plantes traditionnelles de la prostate",
        "Zinc, sélénium et vitamine B6",
        "Sirop 125 ml : 10 ml deux fois par jour"
      ],
      recommendedAr: "الحل المقترح: Prosta Guard / Pack Prostate",
      recommendedFr: "Recommandé : Prosta Guard / Pack Prostate",
      ctaTextAr: "شوف Prosta Guard",
      ctaTextFr: "Découvrir la Solution Prostate",
      ctaLink: "/product/rovanx-prostate",
      accentBorder: "border-cyan-500/40 hover:border-cyan-400",
      accentBg: "from-cyan-950/20 via-white/[0.03] to-black/40",
      accentBadge: "border-cyan-500/30 bg-cyan-500/15 text-cyan-300",
      icon: ShieldCheck,
      iconColor: "text-cyan-400 bg-cyan-500/15 border-cyan-500/30"
    }
  ];

  return (
    <section className="section border-b border-white/10 bg-[#12141a] text-white">
      <div className="container">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-bronze-500/30 bg-bronze-500/10 px-4 py-1.5 text-xs font-black text-bronze-300">
            <Sparkles size={14} className="text-bronze-400" />
            <span>
              {isArabic ? "منتوجات للرجال" : "Produits pour hommes"}
            </span>
          </div>

          <h2 className="mt-4 text-3xl font-black text-white sm:text-4xl lg:text-5xl tracking-tight">
            {isArabic ? "اختر الحل المناسب لاحتياجك الشخصي" : "Choisissez la Solution Adaptée à Votre Besoin"}
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-base text-white/70 sm:text-lg leading-relaxed">
            {isArabic
              ? "مكملات غذائية بنباتات معروفة، تركيبة واضحة، طرد سري والدفع بعد ما تشوف الطرد."
              : "Des compléments aux plantes reconnues, une composition claire, un colis discret et le paiement après vérification."}
          </p>
        </div>

        {/* 3 Solution Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border-2 bg-gradient-to-b ${item.accentBg} p-6 sm:p-7 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 shadow-xl ${item.accentBorder}`}
              >
                <div>
                  {/* Badge & Icon */}
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-black ${item.accentBadge}`}
                    >
                      {isArabic ? item.badgeAr : item.badgeFr}
                    </span>
                    <span
                      className={`grid h-11 w-11 place-items-center rounded-2xl border ${item.iconColor} shadow-md transition-transform duration-300 group-hover:scale-110`}
                    >
                      <Icon size={22} />
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="mt-5 text-2xl font-black text-white group-hover:text-bronze-300 transition-colors">
                    {isArabic ? item.titleAr : item.titleFr}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-white/75 font-medium">
                    {isArabic ? item.subtitleAr : item.subtitleFr}
                  </p>

                  {/* Target Issue pill */}
                  <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.04] p-3 text-xs text-white/80">
                    <span className="font-bold text-bronze-400">
                      {isArabic ? "لمن: " : "Pour qui : "}
                    </span>
                    <span>{isArabic ? item.targetAr : item.targetFr}</span>
                  </div>

                  {/* Key Benefits */}
                  <div className="mt-5 space-y-2.5">
                    {(isArabic ? item.pointsAr : item.pointsFr).map((pt, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-white/85">
                        <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-emerald-400" />
                        <span className="leading-snug">{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer: Recommendation & CTA */}
                <div className="mt-7 border-t border-white/10 pt-5">
                  <div className="mb-3 text-[11px] font-bold text-amber-300/90 flex items-center gap-1.5">
                    <BadgeCheck size={14} className="text-amber-400 shrink-0" />
                    <span>{isArabic ? item.recommendedAr : item.recommendedFr}</span>
                  </div>

                  <Link
                    href={item.ctaLink}
                    className="btn btn-primary flex w-full items-center justify-center gap-2 py-3 text-sm font-black shadow-lg group-hover:brightness-110"
                  >
                    <span>{isArabic ? item.ctaTextAr : item.ctaTextFr}</span>
                    <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Reassurance Footer Strip (Discretion + Inspection) */}
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-md">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-400">
              <Lock size={18} />
            </span>
            <div>
              <h4 className="text-xs font-black text-white">
                {isArabic ? "طرد سري 100%" : "Colis 100% Anonyme"}
              </h4>
              <p className="text-[11px] text-white/60">
                {isArabic ? "كرتونة بدون أي إشارة للمحتوى" : "Emballage neutre sans mention"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-md">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
              <Package size={18} />
            </span>
            <div>
              <h4 className="text-xs font-black text-white">
                {isArabic ? "فحص الطرد قبل الأداء" : "Vérification Avant Paiement"}
              </h4>
              <p className="text-[11px] text-white/60">
                {isArabic ? "افحص علبتك عاد خلص الموزع" : "Contrôlez le colis avant de payer"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-md">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-bronze-500/30 bg-bronze-500/10 text-bronze-400">
              <Truck size={18} />
            </span>
            <div>
              <h4 className="text-xs font-black text-white">
                {isArabic ? "توصيل سريع 24-48 ساعة" : "Livraison Rapide 24/48h"}
              </h4>
              <p className="text-[11px] text-white/60">
                {isArabic ? "بالمجان لجميع مدن المغرب" : "Gratuite partout au Maroc"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-md">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
              <ShieldCheck size={18} />
            </span>
            <div>
              <h4 className="text-xs font-black text-white">
                {isArabic ? "تركيبة واضحة" : "Composition claire"}
              </h4>
              <p className="text-[11px] text-white/60">
                {isArabic ? "المكونات والكميات على العبوة" : "Ingrédients et doses sur l'étiquette"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
