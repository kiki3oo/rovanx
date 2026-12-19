"use client";

import type { LucideIcon } from "lucide-react";
import {
  CheckCircle2,
  ShieldCheck,
  Truck,
  Clock3,
  Star,
  Sparkles,
  Zap,
  Eye,
  Lock,
  HelpCircle,
  ArrowDown,
  Flame,
  Activity,
  HeartPulse,
  Award,
  Layers,
  Droplet
} from "lucide-react";
import { usePreferences } from "@/components/store/preferences-provider";

interface CROConfig {
  trustItems: { icon: LucideIcon; titleAr: string; titleFr: string; subAr: string; subFr: string }[];
  headlineAr: string;
  headlineFr: string;
  subheadlineAr: string;
  subheadlineFr: string;
  comparison: {
    beforeAr: string[];
    beforeFr: string[];
    afterAr: string[];
    afterFr: string[];
  };
  ingredients: {
    nameAr: string;
    nameFr: string;
    roleAr: string;
    roleFr: string;
    descAr: string;
    descFr: string;
    badgeAr: string;
    badgeFr: string;
  }[];
  timeline: {
    phaseAr: string;
    phaseFr: string;
    timeAr: string;
    timeFr: string;
    descAr: string;
    descFr?: string;
  }[];
  faqs: { qAr: string; qFr: string; aAr: string; aFr: string }[];
}

// Landing-page copy rewritten on 2026-12-18 from the supplier labels. Keep it "strong but safe":
// no size, duration, ejaculation, testosterone or cure claims, no invented stats or reviews.
const DISCREET_ITEM = {
  icon: Lock,
  titleAr: "طرد سري 100%",
  titleFr: "Colis 100% discret",
  subAr: "كرتونة مسدودة بلا اسم المنتج",
  subFr: "Carton fermé sans nom de produit"
};

const CHECK_ITEM = {
  icon: Eye,
  titleAr: "شوف الطرد عاد خلّص",
  titleFr: "Vérifiez avant de payer",
  subAr: "الدفع نقداً عند الاستلام",
  subFr: "Paiement en espèces à la livraison"
};

const LIFESTYLE_STEP = {
  phaseAr: "نمط حياة صحي",
  phaseFr: "Hygiène de vie",
  timeAr: "كل نهار",
  timeFr: "Au quotidien",
  descAr: "النعاس مزيان، الحركة والرياضة، الماكلة المتوازنة وتقليل الدخان والضغط: هادو هوما الأساس، والمكمل الغذائي كيكمّلهم وما كيعوضهمش.",
  descFr: "Bon sommeil, activité physique, alimentation équilibrée, moins de tabac et de stress : c'est la base, le complément vient en soutien et ne la remplace pas."
};

const COMMON_FAQS = [
  {
    qAr: "واش هاد المنتج دواء؟",
    qFr: "Est-ce un médicament ?",
    aAr: "لا. هو مكمل غذائي (أو منتج تجميلي بالنسبة للزيت)، ماشي دواء، وما كيعالجش حتى مرض. إلا عندك مشكل صحي أو كتاخد دواء، شاور الطبيب ديالك قبل الاستعمال.",
    aFr: "Non. C'est un complément alimentaire (ou un cosmétique pour l'huile), pas un médicament, et il ne soigne aucune maladie. En cas de problème de santé ou de traitement, demandez l'avis de votre médecin avant utilisation."
  },
  {
    qAr: "واش التوصيل سري؟ واش نقدر نشوف الطرد قبل ما نخلّص؟",
    qFr: "La livraison est-elle discrète ? Puis-je vérifier avant de payer ?",
    aAr: "إيه. الطرد كيوصل فكرتونة مسدودة بلا اسم المنتج من برا. كتشوف الطرد قدام الموزع، ومن بعد كتخلّص نقداً. وإلا ما عجبكش، تقدر ترفضو بلا ما تخلّص والو.",
    aFr: "Oui. Le colis arrive dans un carton fermé, sans nom de produit à l'extérieur. Vous vérifiez le colis devant le livreur, puis vous payez en espèces. Vous pouvez aussi le refuser sans rien payer."
  },
  {
    qAr: "شحال كياخد التوصيل؟",
    qFr: "Quel est le délai de livraison ?",
    aAr: "غالباً من 24 حتى 48 ساعة فالمدن الكبار، ومن 2 حتى 5 أيام فباقي المناطق. كنعيطو ليك قبل باش نأكدو العنوان.",
    aFr: "En général 24 à 48 h dans les grandes villes, 2 à 5 jours ailleurs. Nous vous appelons avant l'envoi pour confirmer l'adresse."
  }
];

const CRO_EXPERIENCES: Record<string, CROConfig> = {
  // Vitality Ultra = Super Maca, 60 capsules
  "rovanx-vitality-60": {
    trustItems: [
      { icon: Zap, titleAr: "طاقة وحيوية", titleFr: "Énergie & vitalité", subAr: "ماكا + جينسنغ أحمر", subFr: "Maca + ginseng rouge" },
      { icon: Layers, titleAr: "8 مكونات فكبسولة", titleFr: "8 actifs par gélule", subAr: "مع فيتامينات B", subFr: "Avec vitamines B" },
      DISCREET_ITEM,
      CHECK_ITEM
    ],
    headlineAr: "رجّع النشاط والثقة فراسك، نهار كامل",
    headlineFr: "Retrouvez énergie et confiance, toute la journée",
    subheadlineAr: "Vitality Ultra كيجمع الماكا البيروفية والجينسنغ الأحمر وحبوب اللقاح وفيتامينات B فكبسولة وحدة. نباتات معروفة تقليدياً عند الرجال بدعم الطاقة والحيوية، مع فيتامينات B اللي كتساهم فتقليل العيا.",
    subheadlineFr: "Vitality Ultra réunit maca du Pérou, ginseng rouge, pollen et vitamines B dans une seule gélule. Des plantes traditionnellement utilisées par les hommes pour l'énergie et la vitalité, avec des vitamines B qui contribuent à réduire la fatigue.",
    comparison: {
      beforeAr: [
        "كتفيق عيان وكتحس بالثقل من الصباح",
        "الضغط ديال الخدمة كياكل ليك الطاقة ديالك",
        "ما بقاش عندك الخاطر للرياضة ولا للخرجات",
        "كتحس بلي الحيوية ديالك نقصات مع الوقت"
      ],
      beforeFr: [
        "Vous vous levez fatigué, sans élan dès le matin",
        "Le stress du travail vous vide de votre énergie",
        "Plus d'envie pour le sport ou les sorties",
        "Vous sentez que votre vitalité a baissé avec le temps"
      ],
      afterAr: [
        "روتين يومي بسيط: كبسولة أو جوج بعد الماكلة",
        "ماكا وجينسنغ أحمر لدعم الطاقة والحيوية",
        "فيتامينات B كتساهم فتقليل العيا والإرهاق",
        "مع النعاس والرياضة، كتعطي لجسمك داكشي اللي محتاج"
      ],
      afterFr: [
        "Un rituel simple : 1 à 2 gélules après le repas",
        "Maca et ginseng rouge pour soutenir énergie et vitalité",
        "Les vitamines B contribuent à réduire la fatigue",
        "Avec sommeil et sport, vous donnez à votre corps ce dont il a besoin"
      ]
    },
    ingredients: [
      { nameAr: "جذر الماكا", nameFr: "Racine de maca", roleAr: "طاقة وحيوية", roleFr: "Énergie et vitalité", descAr: "نبتة من جبال الأنديز كتستعمل تقليدياً عند الرجال لدعم الطاقة والحيوية.", descFr: "Plante des Andes utilisée traditionnellement par les hommes pour l'énergie et la vitalité.", badgeAr: "200 ملغ", badgeFr: "200 mg" },
      { nameAr: "الجينسنغ الأحمر", nameFr: "Ginseng rouge", roleAr: "ضد العيا", roleFr: "Contre la fatigue", descAr: "من أشهر النباتات التقليدية فآسيا للنشاط والحيوية.", descFr: "L'une des plantes traditionnelles asiatiques les plus connues pour la vitalité.", badgeAr: "100 ملغ", badgeFr: "100 mg" },
      { nameAr: "حبوب اللقاح", nameFr: "Pollen", roleAr: "غذاء طبيعي", roleFr: "Nutriment naturel", descAr: "منتج النحل التقليدي، غني بالعناصر الغذائية.", descFr: "Produit de la ruche traditionnel, riche en nutriments.", badgeAr: "80 ملغ", badgeFr: "80 mg" },
      { nameAr: "فيتامينات B", nameFr: "Vitamines B", roleAr: "تقليل العيا", roleFr: "Moins de fatigue", descAr: "كتساهم فتقليل التعب والإرهاق وفالسير العادي ديال الطاقة فالجسم.", descFr: "Contribuent à réduire la fatigue et au métabolisme énergétique normal.", badgeAr: "50 ملغ", badgeFr: "50 mg" },
      { nameAr: "يقطين وقرفة", nameFr: "Courge et cannelle", roleAr: "مكمّلات", roleFr: "Compléments", descAr: "زيت بذور اليقطين (30 ملغ) ومستخلص القرفة (20 ملغ).", descFr: "Huile de graines de courge (30 mg) et extrait de cannelle (20 mg).", badgeAr: "+", badgeFr: "+" }
    ],
    timeline: [
      { phaseAr: "الاستعمال", phaseFr: "Utilisation", timeAr: "كل نهار", timeFr: "Chaque jour", descAr: "1 حتى 2 كبسولة بعد الماكلة مع كاس ديال الما. ما تفوتش هاد الجرعة.", descFr: "1 à 2 gélules après le repas avec un verre d'eau. Ne pas dépasser cette dose." },
      { phaseAr: "الانتظام", phaseFr: "Régularité", timeAr: "شهر حتى جوج", timeFr: "1 à 2 mois", descAr: "النباتات التقليدية كتحتاج الانتظام. علبة 60 كبسولة كتكفي من شهر لجوج. النتائج كتختلف من واحد لآخر.", descFr: "Les plantes demandent de la régularité. Une boîte de 60 gélules dure 1 à 2 mois. Les effets varient selon les personnes." },
      LIFESTYLE_STEP
    ],
    faqs: [
      { qAr: "شنو كاين فـ Vitality Ultra؟", qFr: "Que contient Vitality Ultra ?", aAr: "لكل كبسولة: ماكا 200 ملغ، جينسنغ أحمر 100 ملغ، حبوب اللقاح 80 ملغ، فيتامينات B 50 ملغ، زيت بذور اليقطين 30 ملغ، قرفة 20 ملغ، ستيفيا وسيليكا نباتية.", aFr: "Par gélule : maca 200 mg, ginseng rouge 100 mg, pollen 80 mg, vitamines B 50 mg, huile de graines de courge 30 mg, cannelle 20 mg, stévia et silice végétale." },
      { qAr: "كيفاش نستعملو؟", qFr: "Comment le prendre ?", aAr: "1 حتى 2 كبسولة فالنهار بعد الماكلة مع كاس ديال الما.", aFr: "1 à 2 gélules par jour après le repas, avec un verre d'eau." },
      { qAr: "شكون اللي ما خاصوش ياخدو؟", qFr: "Qui ne doit pas le prendre ?", aAr: "النساء الحوامل أو المرضعات، اللي عمرهم أقل من 18 سنة، واللي عندهم حساسية من حبوب اللقاح. إلا كتاخد دواء (القلب، الضغط، السكر، مميعات الدم) شاور الطبيب.", aFr: "Les femmes enceintes ou allaitantes, les moins de 18 ans et les personnes allergiques au pollen. Sous traitement (cœur, tension, diabète, anticoagulant), demandez l'avis de votre médecin." },
      ...COMMON_FAQS
    ]
  },

  // Vitality Boost = Vitamax, 30 capsules
  "rovanx-vitality-30": {
    trustItems: [
      { icon: Layers, titleAr: "4 نباتات فكبسولة", titleFr: "4 plantes en 1", subAr: "جينسنغ، ماكا، تونغكات، لقاح النخيل", subFr: "Ginseng, maca, tongkat, pollen" },
      { icon: Sparkles, titleAr: "غذاء الملكات", titleFr: "Gelée royale", subAr: "+ بروبوليس ومغنيسيوم", subFr: "+ propolis et magnésium" },
      DISCREET_ITEM,
      CHECK_ITEM
    ],
    headlineAr: "4 نباتات قوية ديال الرجال فكبسولة وحدة",
    headlineFr: "4 grandes plantes pour l'homme dans une seule gélule",
    subheadlineAr: "Vitality Boost كيجمع الجينسنغ والماكا والتونغكات علي وحبوب لقاح النخيل، مع غذاء الملكات والبروبوليس والمغنيسيوم. تركيبة كاملة باش تدعم الطاقة والحيوية ديالك كل نهار.",
    subheadlineFr: "Vitality Boost associe ginseng, maca, tongkat ali et pollen de palmier, avec gelée royale, propolis et magnésium. Une formule complète pour soutenir votre énergie et votre vitalité au quotidien.",
    comparison: {
      beforeAr: [
        "كتسالي النهار وأنت مهلوك",
        "كتشرب القهوة بزاف باش تبقى واقف",
        "ما عندكش الوقت تاخد بزاف ديال المكملات",
        "كتقلب على حاجة طبيعية وساهلة"
      ],
      beforeFr: [
        "Vous finissez la journée épuisé",
        "Vous enchaînez les cafés pour tenir",
        "Pas le temps de prendre plusieurs compléments",
        "Vous cherchez une solution naturelle et simple"
      ],
      afterAr: [
        "كبسولة أو جوج فالنهار، وصافي",
        "4 نباتات تقليدية معروفة عند الرجال",
        "غذاء الملكات وحبوب لقاح النخيل: مكونات معروفة عندنا فالمغرب",
        "مع نمط حياة صحي، كتعاون جسمك يبقى فالفورمة"
      ],
      afterFr: [
        "1 à 2 gélules par jour, c'est tout",
        "4 plantes traditionnelles connues des hommes",
        "Gelée royale et pollen de palmier : des ingrédients bien connus au Maroc",
        "Avec une bonne hygiène de vie, vous aidez votre corps à rester en forme"
      ]
    },
    ingredients: [
      { nameAr: "الجينسنغ", nameFr: "Ginseng", roleAr: "حيوية", roleFr: "Vitalité", descAr: "نبتة تقليدية آسيوية معروفة ضد العيا.", descFr: "Plante asiatique traditionnelle connue contre la fatigue.", badgeAr: "16.67%", badgeFr: "16,67 %" },
      { nameAr: "الماكا", nameFr: "Maca", roleAr: "طاقة", roleFr: "Énergie", descAr: "نبتة الأنديز اللي كيستعملوها الرجال تقليدياً للطاقة.", descFr: "Plante des Andes utilisée traditionnellement par les hommes pour l'énergie.", badgeAr: "16.67%", badgeFr: "16,67 %" },
      { nameAr: "التونغكات علي", nameFr: "Tongkat ali", roleAr: "تقليد آسيوي", roleFr: "Tradition asiatique", descAr: "نبتة كيستعملوها الرجال فجنوب شرق آسيا من قرون.", descFr: "Plante utilisée depuis des siècles par les hommes d'Asie du Sud-Est.", badgeAr: "16.67%", badgeFr: "16,67 %" },
      { nameAr: "حبوب لقاح النخيل", nameFr: "Pollen de palmier", roleAr: "تقليد عربي", roleFr: "Tradition arabe", descAr: "مكون تقليدي معروف فالمغرب والعالم العربي.", descFr: "Ingrédient traditionnel connu au Maroc et dans le monde arabe.", badgeAr: "16.67%", badgeFr: "16,67 %" },
      { nameAr: "غذاء الملكات وبروبوليس", nameFr: "Gelée royale et propolis", roleAr: "منتجات النحل", roleFr: "Produits de la ruche", descAr: "مع سترات المغنيسيوم، الزنك، التورين وL-أرجينين.", descFr: "Avec citrate de magnésium, zinc, taurine et L-arginine.", badgeAr: "3.33%", badgeFr: "3,33 %" }
    ],
    timeline: [
      { phaseAr: "الاستعمال", phaseFr: "Utilisation", timeAr: "كل نهار", timeFr: "Chaque jour", descAr: "1 حتى 2 كبسولة بعد الماكلة مع كاس ديال الما.", descFr: "1 à 2 gélules après le repas avec un verre d'eau." },
      { phaseAr: "الانتظام", phaseFr: "Régularité", timeAr: "2 حتى 4 أسابيع", timeFr: "2 à 4 semaines", descAr: "علبة 30 كبسولة كتكفي من 15 حتى 30 يوم. النتائج كتختلف من واحد لآخر.", descFr: "Une boîte de 30 gélules dure 15 à 30 jours. Les effets varient selon les personnes." },
      LIFESTYLE_STEP
    ],
    faqs: [
      { qAr: "شنو كاين فـ Vitality Boost؟", qFr: "Que contient Vitality Boost ?", aAr: "جينسنغ، ماكا، تونغكات علي وحبوب لقاح النخيل (16.67% لكل واحد)، غذاء الملكات، بروبوليس وسترات المغنيسيوم (3.33%)، زنك، تورين، L-أرجينين، فيتامين B3 وB10.", aFr: "Ginseng, maca, tongkat ali et pollen de palmier (16,67 % chacun), gelée royale, propolis et citrate de magnésium (3,33 %), zinc, taurine, L-arginine, vitamines B3 et B10." },
      { qAr: "شكون اللي ما خاصوش ياخدو؟", qFr: "Qui ne doit pas le prendre ?", aAr: "النساء الحوامل أو المرضعات، أقل من 18 سنة، واللي عندو حساسية من منتجات النحل أو حبوب اللقاح. إلا كتاخد دواء، شاور الطبيب.", aFr: "Femmes enceintes ou allaitantes, moins de 18 ans, personnes allergiques aux produits de la ruche ou au pollen. Sous traitement, demandez l'avis de votre médecin." },
      ...COMMON_FAQS
    ]
  },

  // Prosta Guard = Sirop Support Prostate, 125 ml
  "rovanx-prostate": {
    trustItems: [
      { icon: Droplet, titleAr: "شراب ساهل", titleFr: "Sirop facile", subAr: "10 مل مرتين فالنهار", subFr: "10 ml deux fois par jour" },
      { icon: ShieldCheck, titleAr: "Saw Palmetto + بيجيوم", titleFr: "Saw palmetto + pygeum", subAr: "+ يقطين، زنك، سيلينيوم", subFr: "+ courge, zinc, sélénium" },
      DISCREET_ITEM,
      CHECK_ITEM
    ],
    headlineAr: "راحة المسالك البولية ديالك تستاهل عناية يومية",
    headlineFr: "Votre confort urinaire mérite un soin quotidien",
    subheadlineAr: "Prosta Guard شراب بالبلميط المنشاري (Saw Palmetto) والبيجيوم وبذور اليقطين، مع الزنك والسيلينيوم وفيتامين B6. نباتات معروفة تقليدياً لدعم صحة البروستاتا وراحة المسالك البولية عند الرجال بعد الأربعين.",
    subheadlineFr: "Prosta Guard est un sirop au saw palmetto, au pygeum et aux graines de courge, avec zinc, sélénium et vitamine B6. Des plantes traditionnellement utilisées pour la prostate et le confort urinaire de l'homme après 40 ans.",
    comparison: {
      beforeAr: [
        "كتفيق فالليل باش تمشي للطواليط",
        "كتحس بلي المثانة ما كتخواش مزيان",
        "كتقلب على حل طبيعي مكمّل",
        "ما بغيتيش تاخد بزاف ديال الكبسولات"
      ],
      beforeFr: [
        "Vous vous levez la nuit pour aller aux toilettes",
        "Sensation que la vessie ne se vide pas bien",
        "Vous cherchez un soutien naturel en complément",
        "Vous ne voulez pas avaler trop de gélules"
      ],
      afterAr: [
        "روتين بسيط: 10 مل مرتين فالنهار بعد الماكلة",
        "Saw Palmetto وبيجيوم ويقطين: نباتات تقليدية للبروستاتا",
        "الزنك والسيلينيوم وفيتامين B6 كيكمّلو التركيبة",
        "مع متابعة الطبيب ديالك، كتعطي لجسمك دعم طبيعي"
      ],
      afterFr: [
        "Un rituel simple : 10 ml deux fois par jour après les repas",
        "Saw palmetto, pygeum et courge : des plantes traditionnelles de la prostate",
        "Zinc, sélénium et vitamine B6 complètent la formule",
        "Avec le suivi de votre médecin, un soutien naturel au quotidien"
      ]
    },
    ingredients: [
      { nameAr: "البلميط المنشاري", nameFr: "Saw palmetto", roleAr: "البروستاتا", roleFr: "Prostate", descAr: "مستخلص غني بالأحماض الدهنية (45%)، كيستعمل تقليدياً لراحة المسالك البولية عند الرجال.", descFr: "Extrait riche en acides gras (45 %), utilisé traditionnellement pour le confort urinaire masculin.", badgeAr: "160 ملغ", badgeFr: "160 mg" },
      { nameAr: "بذور اليقطين", nameFr: "Graines de courge", roleAr: "المثانة", roleFr: "Vessie", descAr: "مكون تقليدي معروف لراحة المثانة والمسالك البولية.", descFr: "Ingrédient traditionnel connu pour le confort de la vessie.", badgeAr: "150 ملغ", badgeFr: "150 mg" },
      { nameAr: "البيجيوم الإفريقي", nameFr: "Pygeum africanum", roleAr: "تقليد إفريقي", roleFr: "Tradition africaine", descAr: "لحاء شجرة إفريقية كيستعمل تقليدياً للبروستاتا.", descFr: "Écorce d'un arbre africain utilisée traditionnellement pour la prostate.", badgeAr: "120 ملغ", badgeFr: "120 mg" },
      { nameAr: "زنك، سيلينيوم، B6", nameFr: "Zinc, sélénium, B6", roleAr: "معادن وفيتامين", roleFr: "Minéraux et vitamine", descAr: "زنك 10 ملغ، سيلينيوم 40 ميكروغرام، فيتامين B6 1.5 ملغ.", descFr: "Zinc 10 mg, sélénium 40 µg, vitamine B6 1,5 mg.", badgeAr: "+", badgeFr: "+" }
    ],
    timeline: [
      { phaseAr: "الاستعمال", phaseFr: "Utilisation", timeAr: "كل نهار", timeFr: "Chaque jour", descAr: "10 مل مرتين فالنهار بعد الماكلة. حرّك القرعة مزيان قبل.", descFr: "10 ml deux fois par jour après les repas. Bien agiter avant." },
      { phaseAr: "الانتظام", phaseFr: "Régularité", timeAr: "شهر وأكثر", timeFr: "1 mois et plus", descAr: "النباتات كتحتاج الانتظام. النتائج كتختلف من واحد لآخر.", descFr: "Les plantes demandent de la régularité. Les effets varient selon les personnes." },
      { phaseAr: "متابعة طبية", phaseFr: "Suivi médical", timeAr: "مرة فالعام", timeFr: "Une fois par an", descAr: "بعد الأربعين، فحص البروستاتا عند الطبيب مهم. إلا كان دم فالبول، حريق أو صعوبة كبيرة، شوف الطبيب دغيا.", descFr: "Après 40 ans, un contrôle de la prostate chez le médecin est important. En cas de sang dans les urines, brûlures ou forte gêne, consultez rapidement." }
    ],
    faqs: [
      { qAr: "شنو كاين فـ Prosta Guard؟", qFr: "Que contient Prosta Guard ?", aAr: "Saw Palmetto 160 ملغ، بيجيوم 120 ملغ، بذور اليقطين 150 ملغ، زنك 10 ملغ، سيلينيوم 40 ميكروغرام، فيتامين B6 1.5 ملغ، سوربيتول وغليسيرين.", aFr: "Saw palmetto 160 mg, pygeum 120 mg, graines de courge 150 mg, zinc 10 mg, sélénium 40 µg, vitamine B6 1,5 mg, sorbitol et glycérine." },
      { qAr: "واش نقدر ناخدو مع دوا البروستاتا؟", qFr: "Puis-je le prendre avec un médicament pour la prostate ?", aAr: "لا، إلا بعد رأي الطبيب ديالك. Prosta Guard مكمل غذائي وما كيعوضش العلاج.", aFr: "Pas sans l'avis de votre médecin. Prosta Guard est un complément alimentaire et ne remplace pas un traitement." },
      { qAr: "واش مناسب للنساء؟", qFr: "Convient-il aux femmes ?", aAr: "لا، خاص بالرجال.", aFr: "Non, il est réservé aux hommes." },
      ...COMMON_FAQS
    ]
  },

  // Royal Force = Tongkat Ali, 30 capsules
  "rovanx-maca-max": {
    trustItems: [
      { icon: Award, titleAr: "400 ملغ تونغكات علي", titleFr: "400 mg de tongkat ali", subAr: "فالجرعة اليومية", subFr: "Par dose journalière" },
      { icon: Flame, titleAr: "+ 200 ملغ جينسنغ", titleFr: "+ 200 mg de ginseng", subAr: "مع الفلفل الأسود", subFr: "Avec poivre noir" },
      DISCREET_ITEM,
      CHECK_ITEM
    ],
    headlineAr: "Royal Force: سر التونغكات علي، بجرعة مركّزة",
    headlineFr: "Royal Force : le tongkat ali, en dose concentrée",
    subheadlineAr: "التونغكات علي (Eurycoma longifolia) نبتة كيستعملوها الرجال فماليزيا وإندونيسيا من قرون لدعم الطاقة والحيوية والرغبة. Royal Force كيعطيك 400 ملغ منها فالجرعة، مع 200 ملغ ديال الجينسنغ والفلفل الأسود. 3 مكونات فقط، بلا حوايج زايدة.",
    subheadlineFr: "Le tongkat ali (Eurycoma longifolia) est utilisé depuis des siècles par les hommes de Malaisie et d'Indonésie pour l'énergie, la vitalité et le désir. Royal Force en apporte 400 mg par dose, avec 200 mg de ginseng et du poivre noir. 3 ingrédients, rien de superflu.",
    comparison: {
      beforeAr: [
        "كتحس بلي الحماس والطاقة ديالك نقصو",
        "الضغط والعيا كيأثرو على حياتك الخاصة",
        "عييتي من المنتجات اللي فيها عشرين حاجة",
        "بغيتي حاجة مركّزة وواضحة"
      ],
      beforeFr: [
        "Vous sentez que votre élan et votre énergie ont baissé",
        "Stress et fatigue pèsent sur votre vie privée",
        "Vous en avez assez des formules à vingt ingrédients",
        "Vous voulez quelque chose de concentré et clair"
      ],
      afterAr: [
        "جوج كبسولات فالنهار بعد الماكلة",
        "400 ملغ تونغكات علي: نبتة الرجال التقليدية فآسيا",
        "200 ملغ جينسنغ: نبتة تقليدية ضد العيا",
        "تركيبة بسيطة: 3 مكونات، كتعرف شنو كتاخد"
      ],
      afterFr: [
        "2 gélules par jour après le repas",
        "400 mg de tongkat ali : la plante traditionnelle des hommes en Asie",
        "200 mg de ginseng : une plante traditionnelle contre la fatigue",
        "Formule simple : 3 ingrédients, vous savez ce que vous prenez"
      ]
    },
    ingredients: [
      { nameAr: "التونغكات علي", nameFr: "Tongkat ali", roleAr: "تقليد الرجال فآسيا", roleFr: "Tradition masculine asiatique", descAr: "جذر شجرة Eurycoma longifolia، كيستعمل تقليدياً لدعم الطاقة والحيوية والرغبة عند الرجال.", descFr: "Racine d'Eurycoma longifolia, utilisée traditionnellement pour l'énergie, la vitalité et le désir masculins.", badgeAr: "400 ملغ", badgeFr: "400 mg" },
      { nameAr: "الجينسنغ", nameFr: "Ginseng", roleAr: "ضد العيا", roleFr: "Contre la fatigue", descAr: "من أشهر النباتات التقليدية للنشاط.", descFr: "L'une des plantes traditionnelles les plus connues pour la vitalité.", badgeAr: "200 ملغ", badgeFr: "200 mg" },
      { nameAr: "الفلفل الأسود", nameFr: "Poivre noir", roleAr: "مكمّل", roleFr: "Complément", descAr: "كيتزاد تقليدياً مع المستخلصات النباتية.", descFr: "Traditionnellement associé aux extraits de plantes.", badgeAr: "5 ملغ", badgeFr: "5 mg" }
    ],
    timeline: [
      { phaseAr: "الاستعمال", phaseFr: "Utilisation", timeAr: "كل نهار", timeFr: "Chaque jour", descAr: "2 كبسولات فالنهار بعد الماكلة مع كاس ديال الما.", descFr: "2 gélules par jour après le repas avec un verre d'eau." },
      { phaseAr: "الانتظام", phaseFr: "Régularité", timeAr: "15 يوم فالعلبة", timeFr: "15 jours par boîte", descAr: "علبة 30 كبسولة كتكفي 15 يوم. باش تعطي فرصة للنبتة، خذ 2 حتى 4 علب. النتائج كتختلف من واحد لآخر.", descFr: "Une boîte de 30 gélules dure 15 jours. Pour laisser le temps à la plante, comptez 2 à 4 boîtes. Les effets varient selon les personnes." },
      LIFESTYLE_STEP
    ],
    faqs: [
      { qAr: "شنو كاين فـ Royal Force؟", qFr: "Que contient Royal Force ?", aAr: "فالجرعة اليومية (2 كبسولات): مستخلص التونغكات علي 400 ملغ، مستخلص الجينسنغ 200 ملغ، الفلفل الأسود 5 ملغ.", aFr: "Par dose journalière (2 gélules) : extrait de tongkat ali 400 mg, extrait de ginseng 200 mg, poivre noir 5 mg." },
      { qAr: "شكون اللي ما خاصوش ياخدو؟", qFr: "Qui ne doit pas le prendre ?", aAr: "النساء، أقل من 18 سنة، واللي عندهم مشاكل فالقلب أو الضغط أو كياخدو دواء بلا رأي الطبيب.", aFr: "Les femmes, les moins de 18 ans, et les personnes avec des problèmes cardiaques, de tension ou sous traitement sans avis médical." },
      ...COMMON_FAQS
    ]
  },

  // Testo Drive = Ginseng, 30 capsules
  "rovanx-ginseng": {
    trustItems: [
      { icon: Zap, titleAr: "طاقة وتركيز", titleFr: "Énergie & concentration", subAr: "جوج أنواع ديال الجينسنغ", subFr: "Deux ginsengs" },
      { icon: Activity, titleAr: "ضد الضغط والعيا", titleFr: "Stress & fatigue", subAr: "مع الروديولا", subFr: "Avec rhodiola" },
      DISCREET_ITEM,
      CHECK_ITEM
    ],
    headlineAr: "بقى مركّز ونشيط، حتى فالأيام الصعيبة",
    headlineFr: "Restez concentré et actif, même les jours difficiles",
    subheadlineAr: "Testo Drive كيجمع الجينسنغ الأحمر الكوري والجينسنغ السيبيري والروديولا: نباتات \"متكيّفة\" كتستعمل تقليدياً باش الجسم يقاوم الضغط والعيا. للرجال اللي خدامين بزاف وبغاو يبقاو فالفورمة.",
    subheadlineFr: "Testo Drive associe ginseng rouge coréen, ginseng de Sibérie et rhodiola : des plantes « adaptogènes » utilisées traditionnellement pour aider le corps face au stress et à la fatigue. Pour les hommes actifs qui veulent rester en forme.",
    comparison: {
      beforeAr: [
        "الضغط ديال الخدمة كيتبعك حتى للدار",
        "كتحس بالعيا من نص النهار",
        "صعيب عليك تركّز مدة طويلة",
        "ما بقاش عندك الطاقة للرياضة"
      ],
      beforeFr: [
        "Le stress du travail vous suit jusqu'à la maison",
        "Coup de fatigue dès la mi-journée",
        "Difficile de rester concentré longtemps",
        "Plus d'énergie pour le sport"
      ],
      afterAr: [
        "روتين صباحي بسيط بعد الفطور",
        "جينسنغ أحمر كوري: نبتة تقليدية للطاقة",
        "جينسنغ سيبيري وروديولا: تقليدياً ضد الضغط والعيا",
        "بلا منبّهات صناعية"
      ],
      afterFr: [
        "Un rituel simple le matin après le petit-déjeuner",
        "Ginseng rouge coréen : plante traditionnelle de l'énergie",
        "Ginseng de Sibérie et rhodiola : traditionnellement contre stress et fatigue",
        "Sans stimulant de synthèse"
      ]
    },
    ingredients: [
      { nameAr: "الجينسنغ الأحمر الكوري", nameFr: "Ginseng rouge coréen", roleAr: "طاقة", roleFr: "Énergie", descAr: "Panax ginseng، أشهر نبتة تقليدية للحيوية فآسيا.", descFr: "Panax ginseng, la plante traditionnelle de la vitalité en Asie.", badgeAr: "250 ملغ", badgeFr: "250 mg" },
      { nameAr: "الجينسنغ السيبيري", nameFr: "Ginseng de Sibérie", roleAr: "مقاومة", roleFr: "Résistance", descAr: "Eleutherococcus، كيستعمل تقليدياً باش الجسم يتأقلم مع المجهود.", descFr: "Eleutherococcus, utilisé traditionnellement pour aider le corps à s'adapter à l'effort.", badgeAr: "150 ملغ", badgeFr: "150 mg" },
      { nameAr: "الروديولا", nameFr: "Rhodiola", roleAr: "ضد الضغط", roleFr: "Face au stress", descAr: "نبتة من المناطق الباردة، كتستعمل تقليدياً ضد العيا والضغط.", descFr: "Plante des régions froides, utilisée traditionnellement contre fatigue et stress.", badgeAr: "100 ملغ", badgeFr: "100 mg" }
    ],
    timeline: [
      { phaseAr: "الاستعمال", phaseFr: "Utilisation", timeAr: "الصباح والعشية", timeFr: "Matin et soir", descAr: "كبسولة فالصباح وكبسولة فالعشية بعد الماكلة، مع كاس ديال الما.", descFr: "1 gélule le matin et 1 le soir après le repas, avec un verre d'eau." },
      { phaseAr: "الانتظام", phaseFr: "Régularité", timeAr: "15 يوم فالعلبة", timeFr: "15 jours par boîte", descAr: "علبة 30 كبسولة كتكفي 15 يوم. النتائج كتختلف من واحد لآخر.", descFr: "Une boîte de 30 gélules dure 15 jours. Les effets varient selon les personnes." },
      LIFESTYLE_STEP
    ],
    faqs: [
      { qAr: "شنو كاين فـ Testo Drive؟", qFr: "Que contient Testo Drive ?", aAr: "مستخلص الجينسنغ الأحمر الكوري 250 ملغ، الجينسنغ السيبيري 150 ملغ، الروديولا 100 ملغ.", aFr: "Extrait de ginseng rouge coréen 250 mg, ginseng de Sibérie 150 mg, rhodiola 100 mg." },
      { qAr: "شكون اللي ما خاصوش ياخدو؟", qFr: "Qui ne doit pas le prendre ?", aAr: "النساء الحوامل أو المرضعات، أقل من 18 سنة، اللي عندو ضغط الدم المرتفع بلا علاج أو مشاكل النعاس. إلا كتاخد دواء، شاور الطبيب.", aFr: "Femmes enceintes ou allaitantes, moins de 18 ans, hypertension non traitée ou troubles du sommeil. Sous traitement, demandez l'avis de votre médecin." },
      ...COMMON_FAQS
    ]
  },

  // Control Flow = men's massage oil (cosmetic), 60 ml
  "rovanx-control-oil": {
    trustItems: [
      { icon: Droplet, titleAr: "زيت تدليك 60 مل", titleFr: "Huile de massage 60 ml", subAr: "بقطّارة", subFr: "Avec compte-gouttes" },
      { icon: HeartPulse, titleAr: "إحساس بالدفء", titleFr: "Sensation de chaleur", subAr: "زيوت نباتية", subFr: "Huiles végétales" },
      DISCREET_ITEM,
      CHECK_ITEM
    ],
    headlineAr: "لحظة ديال العناية والراحة، ليك وحدك",
    headlineFr: "Un moment de soin et de confort, rien que pour vous",
    subheadlineAr: "Control Flow زيت تدليك خاص بالرجال، بزيوت نباتية كتعطي إحساس بالدفء والراحة. منتج تجميلي للاستعمال الخارجي، ماشي دواء. قطرات قليلة كتكفي.",
    subheadlineFr: "Control Flow est une huile de massage pour homme, aux huiles végétales qui procurent une sensation de chaleur et de confort. Produit cosmétique à usage externe, pas un médicament. Quelques gouttes suffisent.",
    comparison: {
      beforeAr: ["بغيتي منتج عناية خاص بالرجال", "ما بغيتيش ريحة قوية ولا لزوقية", "بغيتي حاجة ساهلة وسرية"],
      beforeFr: ["Vous voulez un soin pensé pour l'homme", "Pas d'odeur forte ni de texture collante", "Vous voulez quelque chose de simple et discret"],
      afterAr: ["3 حتى 5 قطرات وتدليك خفيف", "إحساس بالدفء والراحة", "قرعة 60 مل كتدوم"],
      afterFr: ["3 à 5 gouttes et un massage doux", "Une sensation de chaleur et de confort", "Un flacon de 60 ml qui dure"]
    },
    ingredients: [
      { nameAr: "زيوت نباتية", nameFr: "Huiles végétales", roleAr: "تدليك", roleFr: "Massage", descAr: "قاعدة ديال زيوت نباتية للتدليك. اللائحة الكاملة مكتوبة على العبوة.", descFr: "Base d'huiles végétales de massage. La liste complète figure sur l'emballage.", badgeAr: "60 مل", badgeFr: "60 ml" }
    ],
    timeline: [
      { phaseAr: "أول مرة", phaseFr: "Première fois", timeAr: "24 ساعة قبل", timeFr: "24 h avant", descAr: "جرّب قطرة على بلاصة صغيرة ديال الجلد (الذراع) وتسنى 24 ساعة.", descFr: "Testez une goutte sur une petite zone de peau (avant-bras) et attendez 24 h." },
      { phaseAr: "الاستعمال", phaseFr: "Utilisation", timeAr: "عند الحاجة", timeFr: "Selon besoin", descAr: "3 حتى 5 قطرات ودلّك بشوية حتى يتشرب. للاستعمال الخارجي فقط.", descFr: "3 à 5 gouttes, masser doucement jusqu'à absorption. Usage externe uniquement." },
      { phaseAr: "انتباه", phaseFr: "Attention", timeAr: "دائماً", timeFr: "Toujours", descAr: "ما تستعملوش مع الواقي الذكري ديال اللاتكس، وحبس إلى وقع حكة أو حريق.", descFr: "Ne pas utiliser avec un préservatif en latex, et arrêter en cas de démangeaison ou de brûlure." }
    ],
    faqs: [
      { qAr: "واش هاد الزيت دواء؟", qFr: "Cette huile est-elle un médicament ?", aAr: "لا، منتج تجميلي للتدليك والعناية، للاستعمال الخارجي فقط.", aFr: "Non, c'est un cosmétique de massage et de soin, à usage externe uniquement." },
      { qAr: "واش نقدر نستعملو مع الواقي الذكري؟", qFr: "Puis-je l'utiliser avec un préservatif ?", aAr: "لا مع الواقي ديال اللاتكس: الزيت يقدر يضعفو.", aFr: "Pas avec un préservatif en latex : l'huile peut l'abîmer." },
      COMMON_FAQS[1],
      COMMON_FAQS[2]
    ]
  },

  // Vital Protein = Vital Boost Protein, 250 g
  "rovanx-vital-protein": {
    trustItems: [
      { icon: Activity, titleAr: "بروتين Whey", titleFr: "Protéine whey", subAr: "للعضلات", subFr: "Pour les muscles" },
      { icon: Sparkles, titleAr: "+ ماكا وجينسنغ", titleFr: "+ maca et ginseng", subAr: "مع الزنك وB12", subFr: "Avec zinc et B12" },
      DISCREET_ITEM,
      CHECK_ITEM
    ],
    headlineAr: "البروتين ديال الرجال، مع الماكا والجينسنغ",
    headlineFr: "La protéine de l'homme, avec maca et ginseng",
    subheadlineAr: "Vital Protein كيجمع بروتين مصل اللبن (Whey) مع الماكا والجينسنغ الأحمر وL-أرجينين والزنك وفيتامين B12. البروتين كيساهم فالحفاظ على العضلات ونموها، وفيتامين B12 كيساهم فتقليل العيا.",
    subheadlineFr: "Vital Protein associe protéine de lactosérum (whey), maca, ginseng rouge, L-arginine, zinc et vitamine B12. Les protéines contribuent au maintien et à la croissance musculaire ; la vitamine B12 contribue à réduire la fatigue.",
    comparison: {
      beforeAr: ["كتدير الرياضة وما كتاكلش بروتين كافي", "كتحس بالعيا بعد التمرين", "بغيتي حاجة ساهلة فالصباح"],
      beforeFr: ["Vous faites du sport sans assez de protéines", "Fatigue après l'entraînement", "Vous voulez quelque chose de rapide le matin"],
      afterAr: ["ملعقة فالما أو الحليب", "البروتين كيساهم فالحفاظ على العضلات ونموها", "ماكا وجينسنغ أحمر: نباتات تقليدية للطاقة"],
      afterFr: ["Une cuillère dans l'eau ou le lait", "Les protéines contribuent au maintien et à la croissance musculaire", "Maca et ginseng rouge : plantes traditionnelles de l'énergie"]
    },
    ingredients: [
      { nameAr: "بروتين مصل اللبن", nameFr: "Protéine whey", roleAr: "العضلات", roleFr: "Muscles", descAr: "البروتين كيساهم فالحفاظ على الكتلة العضلية ونموها.", descFr: "Les protéines contribuent au maintien et à l'augmentation de la masse musculaire.", badgeAr: "Whey", badgeFr: "Whey" },
      { nameAr: "الماكا والجينسنغ الأحمر", nameFr: "Maca et ginseng rouge", roleAr: "طاقة", roleFr: "Énergie", descAr: "مستخلص الماكا 10:1 ومستخلص الجينسنغ الأحمر 4%.", descFr: "Extrait de maca 10:1 et extrait de ginseng rouge 4 %.", badgeAr: "نباتات", badgeFr: "Plantes" },
      { nameAr: "L-أرجينين، زنك، B12", nameFr: "L-arginine, zinc, B12", roleAr: "مكمّلات", roleFr: "Compléments", descAr: "فيتامين B12 كيساهم فتقليل التعب والإرهاق.", descFr: "La vitamine B12 contribue à réduire la fatigue.", badgeAr: "+", badgeFr: "+" }
    ],
    timeline: [
      { phaseAr: "الاستعمال", phaseFr: "Utilisation", timeAr: "مرة فالنهار", timeFr: "1 fois par jour", descAr: "ملعقة فـ 200 مل ديال الما أو الحليب، فالصباح أو قبل الرياضة. تبّع الجرعة المكتوبة على العبوة.", descFr: "Une cuillère dans 200 ml d'eau ou de lait, le matin ou avant le sport. Respectez la dose indiquée sur l'emballage." },
      { phaseAr: "مع الرياضة", phaseFr: "Avec le sport", timeAr: "كل أسبوع", timeFr: "Chaque semaine", descAr: "البروتين كيعطي نتيجة مع التمارين والماكلة المتوازنة.", descFr: "Les protéines donnent leur intérêt avec l'entraînement et une alimentation équilibrée." },
      LIFESTYLE_STEP
    ],
    faqs: [
      { qAr: "شنو كاين فـ Vital Protein؟", qFr: "Que contient Vital Protein ?", aAr: "بروتين مصل اللبن، مستخلص الماكا 10:1، مستخلص الجينسنغ الأحمر 4%، L-أرجينين، بيسغليسينات الزنك، فيتامين B12، صمغ عربي، نكهة طبيعية وستيفيا. يحتوي على الحليب.", aFr: "Protéine de lactosérum, extrait de maca 10:1, extrait de ginseng rouge 4 %, L-arginine, bisglycinate de zinc, vitamine B12, gomme arabique, arôme naturel et stévia. Contient du lait." },
      { qAr: "واش مناسب إلا عندي حساسية من الحليب؟", qFr: "Convient-il en cas d'allergie au lait ?", aAr: "لا، فيه بروتين الحليب.", aFr: "Non, il contient des protéines de lait." },
      ...COMMON_FAQS
    ]
  }
};


export function ProductCroExperience({ slug }: { slug: string }) {
  const { locale } = usePreferences();
  const isArabic = locale === "ar";

  const config = CRO_EXPERIENCES[slug];
  if (!config) return null;

  return (
    <div className="border-t border-white/10 bg-[#0e1015] text-white">
      {/* 1. Trust & Reassurance Bar */}
      <section className="border-b border-white/10 bg-gradient-to-r from-bronze-950/40 via-bronze-900/20 to-bronze-950/40 py-6">
        <div className="container">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {config.trustItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="flex items-center gap-3 rounded-xl border border-bronze-500/20 bg-white/[0.03] p-3 backdrop-blur-sm">
                  <Icon className="h-6 w-6 shrink-0 text-bronze-400" />
                  <div>
                    <p className="text-xs font-black text-white">{isArabic ? item.titleAr : item.titleFr}</p>
                    <p className="text-[11px] text-white/60">{isArabic ? item.subAr : item.subFr}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Problem vs Solution */}
      <section className="section relative z-10 py-14">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-bold text-amber-400">
              <Sparkles size={14} />
              {isArabic ? "روتين بسيط، مكونات واضحة" : "Un rituel simple, des ingrédients clairs"}
            </span>
            <h2 className="mt-3 text-2xl font-black text-white sm:text-3xl lg:text-4xl">
              {isArabic ? config.headlineAr : config.headlineFr}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">
              {isArabic ? config.subheadlineAr : config.subheadlineFr}
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {/* Before */}
            <div className="rounded-2xl border border-red-500/20 bg-red-950/10 p-6 backdrop-blur-sm">
              <div className="flex items-center gap-2 border-b border-red-500/20 pb-4">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-red-500/20 text-sm font-black text-red-400">
                  ✕
                </span>
                <h3 className="text-lg font-black text-red-300">
                  {isArabic ? "واش كتعرف هاد الإحساس؟" : "Ça vous parle ?"}
                </h3>
              </div>
              <ul className="mt-4 space-y-3">
                {(isArabic ? config.comparison.beforeAr : config.comparison.beforeFr).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-white/80">
                    <span className="mt-0.5 text-red-400">✗</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* After */}
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/15 p-6 backdrop-blur-sm shadow-xl">
              <div className="flex items-center gap-2 border-b border-emerald-500/20 pb-4">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/20 text-sm font-black text-emerald-400">
                  ✓
                </span>
                <h3 className="text-lg font-black text-emerald-300">
                  {isArabic ? "شنو كيعطيك المنتج:" : "Ce que vous apporte le produit :"}
                </h3>
              </div>
              <ul className="mt-4 space-y-3">
                {(isArabic ? config.comparison.afterAr : config.comparison.afterFr).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-white/90">
                    <span className="mt-0.5 text-emerald-400">✓</span>
                    <span className="font-semibold">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Active Ingredients */}
      <section className="section relative z-10 border-t border-white/10 bg-[#12141a]/60 py-14 backdrop-blur-sm">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-black text-white sm:text-3xl">
              {isArabic ? "شنو كاين لداخل" : "Ce qu'il y a dedans"}
            </h2>
            <p className="mt-2 text-sm text-white/70">
              {isArabic
                ? "التركيبة والكميات كما هي مكتوبة على العبوة."
                : "La composition et les quantités telles qu'indiquées sur l'emballage."}
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {config.ingredients.map((ing, idx) => (
              <div
                key={idx}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm transition-all hover:border-bronze-400/40 hover:bg-white/[0.05]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-bronze-500/30 bg-bronze-500/10 px-2.5 py-0.5 text-[11px] font-bold text-bronze-300">
                      {isArabic ? ing.badgeAr : ing.badgeFr}
                    </span>
                    <CheckCircle2 size={16} className="text-emerald-400" />
                  </div>
                  <h3 className="mt-3 text-base font-black text-white group-hover:text-amber-300">
                    {isArabic ? ing.nameAr : ing.nameFr}
                  </h3>
                  <p className="mt-1 text-xs font-bold text-amber-400">
                    {isArabic ? ing.roleAr : ing.roleFr}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-white/70">
                    {isArabic ? ing.descAr : ing.descFr}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Timeline */}
      <section className="section relative z-10 border-t border-white/10 py-14">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-black text-white sm:text-3xl">
              {isArabic ? "طريقة الاستعمال" : "Mode d'emploi"}
            </h2>
            <p className="mt-2 text-sm text-white/70">
              {isArabic ? "كيفاش تستعملو مزيان" : "Comment bien l'utiliser"}
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {config.timeline.map((step, idx) => (
              <div key={idx} className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm">
                <div className="flex items-center justify-between">
                  <span className="rounded-lg bg-amber-500/20 px-2.5 py-1 text-xs font-black text-amber-300">
                    {isArabic ? step.timeAr : step.timeFr}
                  </span>
                  <span className="text-xs font-bold text-white/40">#{idx + 1}</span>
                </div>
                <h3 className="mt-4 text-base font-black text-white">{isArabic ? step.phaseAr : step.phaseFr}</h3>
                <p className="mt-2 text-xs leading-relaxed text-white/70">{isArabic ? step.descAr : (step.descFr || step.descAr)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. 100% Discreet Packaging Guarantee Box */}
      <section className="section relative z-10 border-t border-white/10 bg-[#12141a]/80 py-12 backdrop-blur-sm">
        <div className="container">
          <div className="rounded-3xl border-2 border-bronze-500/40 bg-gradient-to-br from-bronze-950/40 via-graphite-950 to-bronze-950/30 p-8 shadow-2xl backdrop-blur-md">
            <div className="grid gap-6 md:grid-cols-3">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-amber-500/30 bg-amber-500/10 text-amber-400">
                  <Lock size={24} />
                </div>
                <div>
                  <h3 className="text-base font-black text-white">{isArabic ? "تغليف سري ومحكم 100%" : "Colis 100% Anonyme"}</h3>
                  <p className="mt-1 text-xs text-white/70">
                    {isArabic
                      ? "الطرد كرتوني مقفل بإحكام وبدون أي اسم أو عبارة محرجة من الخارج، لضمان خصوصيتك التامة."
                      : "Colis carton scellé sans mention du produit extérieur pour une discrétion absolue."}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                  <Eye size={24} />
                </div>
                <div>
                  <h3 className="text-base font-black text-white">{isArabic ? "حق المعاينة قبل الدفع" : "Vérification à la livraison"}</h3>
                  <p className="mt-1 text-xs text-white/70">
                    {isArabic
                      ? "افحص طردك وتأكد من العلبة وسلامتها بيدك عاد خلص الموزع. راحة بالك وثقتك مضمونة."
                      : "Vous vérifiez votre colis avant de régler le montant au livreur."}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
                  <Truck size={24} />
                </div>
                <div>
                  <h3 className="text-base font-black text-white">{isArabic ? "توصيل لباب دارك" : "Livraison à domicile"}</h3>
                  <p className="mt-1 text-xs text-white/70">
                    {isArabic
                      ? "غالباً من 24 حتى 48 ساعة فالمدن الكبار، مع مكالمة تأكيد قبل الإرسال."
                      : "Livraison rapide dans toutes les villes du Maroc avec appel de confirmation préalable."}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6 text-center">
              <a
                href="#cod-form"
                className="btn btn-primary inline-flex items-center gap-2 px-8 py-3.5 text-base font-black uppercase tracking-wider shadow-lg hover:shadow-xl"
              >
                <span>{isArabic ? "اضغط هنا لاختيار باقتك والطلب الآن" : "Commander maintenant - Paiement à la livraison"}</span>
                <ArrowDown size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQs */}
      <section className="section relative z-10 border-t border-white/10 py-12">
        <div className="container max-w-3xl">
          <div className="text-center">
            <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-bold text-white/70">
              <HelpCircle size={14} className="text-amber-400" />
              {isArabic ? "أسئلة شائعة وإجابات صريحة" : "Questions Fréquentes"}
            </span>
            <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">
              {isArabic ? "كل ما تود معرفته قبل الطلب" : "Tout ce que vous devez savoir"}
            </h2>
          </div>

          <div className="mt-8 space-y-4">
            {config.faqs.map((faq, idx) => (
              <div key={idx} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <h3 className="text-sm font-black text-white sm:text-base">
                  {isArabic ? faq.qAr : faq.qFr}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-white/70 sm:text-sm">
                  {isArabic ? faq.aAr : faq.aFr}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
