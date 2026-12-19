import type { SupportedLocale } from "@/components/store/preferences-provider";

export type LocalizedTextMap = Record<SupportedLocale, string>;

export type ProductHighlight = {
  icon: string;
  text: LocalizedTextMap;
};

export type ProductTranslation = {
  name: LocalizedTextMap;
  badge: LocalizedTextMap;
  tagline: LocalizedTextMap;
  shortDescription: LocalizedTextMap;
  highlights: ProductHighlight[];
  benefits: Record<SupportedLocale, string[]>;
  ingredients: LocalizedTextMap;
  usageInstructions: LocalizedTextMap;
  warnings: LocalizedTextMap;
  regulatoryInformation: LocalizedTextMap;
};

export type BundleTranslation = {
  name: LocalizedTextMap;
  badge: LocalizedTextMap;
  description: LocalizedTextMap;
};

// Product copy rewritten on 2026-12-18 from the Space Seller technical sheets and Canva label templates.
// Rules: no medical, size, duration or "testosterone" claims; dosage and warnings follow the supplier label.
// TODO(ONSSA): add each product's ONSSA authorisation number to regulatoryInformation once Space Seller sends it.

const SUPPLEMENT_REGULATORY: LocalizedTextMap = {
  ar: "مكمل غذائي وليس دواءً. لا يُستعمل لتشخيص أي مرض أو علاجه أو الوقاية منه. النتائج تختلف من شخص لآخر. المعلومات القانونية الكاملة (رقم ONSSA، المصنّع، رقم الحصة وتاريخ الصلاحية) مكتوبة على العبوة.",
  fr: "Complément alimentaire, ce n'est pas un médicament. Il n'est pas destiné à diagnostiquer, traiter ou prévenir une maladie. Les effets varient selon les personnes. Les mentions légales complètes (n° ONSSA, fabricant, lot et date limite) figurent sur l'emballage.",
  en: "Food supplement, not a medicine. It is not intended to diagnose, treat or prevent any disease. Results vary from person to person. Full legal information (ONSSA number, manufacturer, batch and expiry date) is printed on the pack."
};

const CAPSULE_WARNINGS: LocalizedTextMap = {
  ar: "يُحفظ بعيداً عن متناول الأطفال. لا تتجاوز الجرعة اليومية الموصى بها. لا يعوّض نظاماً غذائياً متنوعاً ومتوازناً. لا يُنصح به للنساء الحوامل أو المرضعات ولا لمن هم أقل من 18 سنة. استشر طبيبك قبل الاستعمال إذا كنت تتناول دواءً (خاصة أدوية القلب أو الضغط أو السكري أو المميعات) أو عندك مشكل صحي. يُحفظ في مكان جاف وبارد بعيداً عن الضوء.",
  fr: "Tenir hors de portée des enfants. Ne pas dépasser la dose journalière recommandée. Ne se substitue pas à une alimentation variée et équilibrée. Déconseillé aux femmes enceintes ou allaitantes et aux moins de 18 ans. Demandez l'avis de votre médecin si vous suivez un traitement (notamment cardiaque, tension, diabète ou anticoagulant) ou si vous avez un problème de santé. Conserver dans un endroit sec et frais, à l'abri de la lumière.",
  en: "Keep out of reach of children. Do not exceed the recommended daily dose. Not a substitute for a varied and balanced diet. Not recommended for pregnant or breastfeeding women or under-18s. Ask your doctor before use if you take any medication (especially for the heart, blood pressure, diabetes or blood thinners) or have a health condition. Store in a cool, dry place away from light."
};

const DELIVERY_BENEFIT = {
  ar: "توصيل فابور لجميع المدن، الدفع عند الاستلام، طرد سري بلا اسم المنتج، ومعاينة الطرد قبل الدفع.",
  fr: "Livraison gratuite partout au Maroc, paiement à la livraison, colis discret sans nom de produit, vérification du colis avant de payer.",
  en: "Free delivery across Morocco, cash on delivery, discreet parcel with no product name, check the parcel before you pay."
};

const DELIVERY_HIGHLIGHT: ProductHighlight = {
  icon: "📦",
  text: {
    ar: "توصيل فابور + طرد سري + الدفع عند الاستلام",
    fr: "Livraison gratuite + colis discret + paiement à la livraison",
    en: "Free delivery + discreet parcel + cash on delivery"
  }
};

export const PRODUCT_TRANSLATIONS: Record<string, ProductTranslation> = {
  // Supplier product: Super Maca (Space Seller SKU "maca"), 60 capsules.
  "rovanx-vitality-60": {
    name: { ar: "Vitality Ultra", fr: "Vitality Ultra", en: "Vitality Ultra" },
    badge: { ar: "60 كبسولة", fr: "60 gélules", en: "60 capsules" },
    tagline: {
      ar: "رجع ليك النشاط والحيوية والثقة فراسك، بتركيبة الماكا والجينسنغ الأحمر",
      fr: "Retrouvez énergie, vitalité et confiance grâce à la maca et au ginseng rouge",
      en: "Get your energy, vitality and confidence back with maca and red ginseng"
    },
    shortDescription: {
      ar: "Vitality Ultra مكمل غذائي بالماكا البيروفية والجينسنغ الأحمر وحبوب اللقاح وفيتامينات B، كيساهم فدعم الطاقة والحيوية الطبيعية ديال الراجل. كبسولة أو جوج فالنهار بعد الماكلة، ومعاها نمط حياة صحي، باش تحس براسك فالفورمة نهار كامل.",
      fr: "Vitality Ultra est un complément alimentaire à base de maca du Pérou, de ginseng rouge, de pollen et de vitamines B, qui contribue à soutenir l'énergie et la vitalité naturelles de l'homme. 1 à 2 gélules par jour après le repas, avec une bonne hygiène de vie.",
      en: "Vitality Ultra is a food supplement with Peruvian maca, red ginseng, pollen and B vitamins that helps support a man's natural energy and vitality. 1 to 2 capsules a day after a meal, alongside a healthy lifestyle."
    },
    highlights: [
      { icon: "⚡", text: { ar: "طاقة وحيوية طول النهار", fr: "Énergie et vitalité au quotidien", en: "Everyday energy and vitality" } },
      { icon: "🌿", text: { ar: "ماكا + جينسنغ أحمر + حبوب اللقاح", fr: "Maca + ginseng rouge + pollen", en: "Maca + red ginseng + pollen" } },
      { icon: "💊", text: { ar: "60 كبسولة: 1 إلى 2 فالنهار", fr: "60 gélules : 1 à 2 par jour", en: "60 capsules: 1 to 2 a day" } },
      DELIVERY_HIGHLIGHT
    ],
    benefits: {
      ar: [
        "الماكا البيروفية والجينسنغ الأحمر: نباتات معروفة تقليدياً بدعم الطاقة والحيوية عند الرجال.",
        "فيتامينات B كتساهم فتقليل التعب والإرهاق وفالسير العادي ديال الطاقة فالجسم.",
        "باش تبقى نشيط فالخدمة، فالرياضة وفحياتك الخاصة، وترجع ليك الثقة فراسك.",
        "تركيبة نباتية: ماكا، جينسنغ أحمر، حبوب اللقاح، زيت بذور اليقطين، القرفة.",
        "علبة 60 كبسولة كتكفيك من شهر لجوج شهور حسب الجرعة.",
        DELIVERY_BENEFIT.ar
      ],
      fr: [
        "Maca du Pérou et ginseng rouge : des plantes traditionnellement utilisées pour soutenir l'énergie et la vitalité masculines.",
        "Les vitamines B contribuent à réduire la fatigue et au métabolisme énergétique normal.",
        "Pour rester actif au travail, au sport et dans votre vie privée, et retrouver confiance en vous.",
        "Formule végétale : maca, ginseng rouge, pollen, huile de graines de courge, cannelle.",
        "Boîte de 60 gélules : 1 à 2 mois selon la dose.",
        DELIVERY_BENEFIT.fr
      ],
      en: [
        "Peruvian maca and red ginseng: plants traditionally used to support male energy and vitality.",
        "B vitamins contribute to the reduction of tiredness and fatigue and to normal energy metabolism.",
        "Stay active at work, in sport and in your private life, and feel confident again.",
        "Plant-based formula: maca, red ginseng, pollen, pumpkin seed oil, cinnamon.",
        "Box of 60 capsules: 1 to 2 months depending on the dose.",
        DELIVERY_BENEFIT.en
      ]
    },
    ingredients: {
      ar: "لكل كبسولة: مستخلص جذر الماكا 200 ملغ، مستخلص الجينسنغ الأحمر 100 ملغ، مستخلص حبوب اللقاح 80 ملغ، مركب فيتامينات B 50 ملغ، مسحوق زيت بذور اليقطين 30 ملغ، مستخلص القرفة 20 ملغ، ستيفيا 10 ملغ، سيليكا نباتية 10 ملغ.",
      fr: "Par gélule : extrait de racine de maca 200 mg, extrait de ginseng rouge 100 mg, extrait de pollen 80 mg, complexe de vitamines B 50 mg, poudre d'huile de graines de courge 30 mg, extrait de cannelle 20 mg, stévia 10 mg, silice végétale 10 mg.",
      en: "Per capsule: maca root extract 200 mg, red ginseng extract 100 mg, pollen extract 80 mg, vitamin B complex 50 mg, pumpkin seed oil powder 30 mg, cinnamon extract 20 mg, stevia 10 mg, plant silica 10 mg."
    },
    usageInstructions: {
      ar: "1 إلى 2 كبسولة فاليوم بعد الماكلة مع كاس ديال الما. ما تفوتش الجرعة اليومية.",
      fr: "1 à 2 gélules par jour après le repas, avec un verre d'eau. Ne pas dépasser cette dose.",
      en: "1 to 2 capsules a day after a meal, with a glass of water. Do not exceed this dose."
    },
    warnings: CAPSULE_WARNINGS,
    regulatoryInformation: SUPPLEMENT_REGULATORY
  },

  // Supplier product: Vitamax (Space Seller SKU "vitamax"), 30 capsules.
  "rovanx-vitality-30": {
    name: { ar: "Vitality Boost", fr: "Vitality Boost", en: "Vitality Boost" },
    badge: { ar: "30 كبسولة", fr: "30 gélules", en: "30 capsules" },
    tagline: {
      ar: "خليط ديال 4 نباتات قوية للرجال: جينسنغ، ماكا، تونغكات علي وحبوب لقاح النخيل",
      fr: "4 plantes phares pour l'homme : ginseng, maca, tongkat ali et pollen de palmier",
      en: "4 key plants for men: ginseng, maca, tongkat ali and date palm pollen"
    },
    shortDescription: {
      ar: "Vitality Boost مكمل غذائي كيجمع الجينسنغ والماكا والتونغكات علي وحبوب لقاح النخيل، مع غذاء الملكات والعكبر (البروبوليس) والمغنيسيوم. تركيبة كاملة باش تدعم الطاقة والحيوية ديالك يومياً.",
      fr: "Vitality Boost est un complément alimentaire qui associe ginseng, maca, tongkat ali et pollen de palmier, avec gelée royale, propolis et magnésium. Une formule complète pour soutenir votre énergie et votre vitalité au quotidien.",
      en: "Vitality Boost is a food supplement combining ginseng, maca, tongkat ali and date palm pollen, with royal jelly, propolis and magnesium. A complete formula to support your daily energy and vitality."
    },
    highlights: [
      { icon: "🌿", text: { ar: "4 نباتات فكبسولة وحدة", fr: "4 plantes en une gélule", en: "4 plants in one capsule" } },
      { icon: "🍯", text: { ar: "غذاء الملكات + بروبوليس", fr: "Gelée royale + propolis", en: "Royal jelly + propolis" } },
      { icon: "💊", text: { ar: "30 كبسولة: 1 إلى 2 فالنهار", fr: "30 gélules : 1 à 2 par jour", en: "30 capsules: 1 to 2 a day" } },
      DELIVERY_HIGHLIGHT
    ],
    benefits: {
      ar: [
        "جينسنغ، ماكا وتونغكات علي: نباتات معروفة تقليدياً عند الرجال بدعم الطاقة والحيوية.",
        "حبوب لقاح النخيل وغذاء الملكات: من أشهر المكونات التقليدية فالمغرب والعالم العربي.",
        "باش تبدا نهارك بالنشاط وتكمل بلا ما تحس بالعيا.",
        "تركيبة غنية: جينسنغ، ماكا، تونغكات علي، حبوب لقاح النخيل، غذاء الملكات، بروبوليس، مغنيسيوم، زنك، تورين، L-أرجينين.",
        DELIVERY_BENEFIT.ar
      ],
      fr: [
        "Ginseng, maca et tongkat ali : des plantes traditionnellement utilisées par les hommes pour soutenir énergie et vitalité.",
        "Pollen de palmier et gelée royale : des ingrédients traditionnels réputés au Maroc et dans le monde arabe.",
        "Pour démarrer la journée avec énergie et la finir sans coup de fatigue.",
        "Formule riche : ginseng, maca, tongkat ali, pollen de palmier, gelée royale, propolis, magnésium, zinc, taurine, L-arginine.",
        DELIVERY_BENEFIT.fr
      ],
      en: [
        "Ginseng, maca and tongkat ali: plants traditionally used by men to support energy and vitality.",
        "Date palm pollen and royal jelly: traditional ingredients well known in Morocco and the Arab world.",
        "Start your day with energy and finish it without the slump.",
        "Rich formula: ginseng, maca, tongkat ali, date palm pollen, royal jelly, propolis, magnesium, zinc, taurine, L-arginine.",
        DELIVERY_BENEFIT.en
      ]
    },
    ingredients: {
      ar: "مستخلص الجينسنغ 16.67%، مستخلص الماكا 16.67%، مستخلص التونغكات علي 16.67%، حبوب لقاح النخيل 16.67%، غذاء الملكات 3.33%، بروبوليس 3.33%، سترات المغنيسيوم 3.33%، غلوكونات الزنك 0.67%، تورين 0.67%، L-أرجينين 0.67%، فيتامين B3، فيتامين B10 (PABA)، عامل مضاد للتكتل: ستيرات المغنيسيوم.",
      fr: "Extrait de ginseng 16,67 %, extrait de maca 16,67 %, extrait de tongkat ali 16,67 %, pollen de palmier 16,67 %, gelée royale 3,33 %, propolis 3,33 %, citrate de magnésium 3,33 %, gluconate de zinc 0,67 %, taurine 0,67 %, L-arginine 0,67 %, vitamine B3, vitamine B10 (PABA), antiagglomérant : stéarate de magnésium.",
      en: "Ginseng extract 16.67%, maca extract 16.67%, tongkat ali extract 16.67%, date palm pollen 16.67%, royal jelly 3.33%, propolis 3.33%, magnesium citrate 3.33%, zinc gluconate 0.67%, taurine 0.67%, L-arginine 0.67%, vitamin B3, vitamin B10 (PABA), anti-caking agent: magnesium stearate."
    },
    usageInstructions: {
      ar: "1 إلى 2 كبسولة فاليوم بعد الماكلة مع كاس ديال الما. ما تفوتش الجرعة اليومية.",
      fr: "1 à 2 gélules par jour après le repas, avec un verre d'eau. Ne pas dépasser cette dose.",
      en: "1 to 2 capsules a day after a meal, with a glass of water. Do not exceed this dose."
    },
    warnings: {
      ar: CAPSULE_WARNINGS.ar + " يحتوي على منتجات النحل (غذاء الملكات، بروبوليس) وحبوب اللقاح: لا يُنصح به في حالة الحساسية منها.",
      fr: CAPSULE_WARNINGS.fr + " Contient des produits de la ruche (gelée royale, propolis) et du pollen : déconseillé en cas d'allergie.",
      en: CAPSULE_WARNINGS.en + " Contains bee products (royal jelly, propolis) and pollen: not recommended if you are allergic to them."
    },
    regulatoryInformation: SUPPLEMENT_REGULATORY
  },

  // Supplier product: Sirop Support Prostate (Space Seller SKU "sirop-prostat"), 125 ml.
  "rovanx-prostate": {
    name: { ar: "Prosta Guard", fr: "Prosta Guard", en: "Prosta Guard" },
    badge: { ar: "شراب 125 مل", fr: "Sirop 125 ml", en: "125 ml syrup" },
    tagline: {
      ar: "شراب بالنباتات لدعم صحة البروستاتا وراحة المسالك البولية عند الرجال",
      fr: "Un sirop aux plantes pour le confort urinaire et la prostate de l'homme",
      en: "A plant-based syrup for men's prostate and urinary comfort"
    },
    shortDescription: {
      ar: "Prosta Guard مكمل غذائي على شكل شراب، فيه مستخلص البلميط المنشاري (Saw Palmetto) والبيجيوم وبذور اليقطين، مع الزنك والسيلينيوم وفيتامين B6. كيساهم فدعم صحة البروستاتا وراحة المسالك البولية عند الرجال بعد سن الأربعين.",
      fr: "Prosta Guard est un complément alimentaire en sirop à base de saw palmetto, de pygeum et de graines de courge, avec zinc, sélénium et vitamine B6. Il contribue au confort urinaire et au bien-être de la prostate chez l'homme après 40 ans.",
      en: "Prosta Guard is a food supplement syrup with saw palmetto, pygeum and pumpkin seed, plus zinc, selenium and vitamin B6. It helps support prostate wellbeing and urinary comfort in men over 40."
    },
    highlights: [
      { icon: "🌿", text: { ar: "Saw Palmetto + بيجيوم + يقطين", fr: "Saw palmetto + pygeum + courge", en: "Saw palmetto + pygeum + pumpkin" } },
      { icon: "🌙", text: { ar: "راحة المسالك البولية", fr: "Confort urinaire", en: "Urinary comfort" } },
      { icon: "🥄", text: { ar: "10 مل مرتين فالنهار", fr: "10 ml deux fois par jour", en: "10 ml twice a day" } },
      DELIVERY_HIGHLIGHT
    ],
    benefits: {
      ar: [
        "البلميط المنشاري (Saw Palmetto) وبذور اليقطين: نباتات معروفة تقليدياً لدعم راحة المسالك البولية عند الرجال.",
        "البيجيوم الإفريقي: لحاء شجرة كيتستعمل تقليدياً لصحة البروستاتا.",
        "الزنك والسيلينيوم وفيتامين B6 كيكمّلو التركيبة.",
        "شكل شراب ساهل فالاستعمال: 10 مل مرتين فالنهار بعد الماكلة.",
        DELIVERY_BENEFIT.ar
      ],
      fr: [
        "Saw palmetto et graines de courge : des plantes traditionnellement utilisées pour le confort urinaire de l'homme.",
        "Pygeum africanum : une écorce utilisée traditionnellement pour la prostate.",
        "Zinc, sélénium et vitamine B6 complètent la formule.",
        "Sirop facile à prendre : 10 ml deux fois par jour après les repas.",
        DELIVERY_BENEFIT.fr
      ],
      en: [
        "Saw palmetto and pumpkin seed: plants traditionally used for men's urinary comfort.",
        "Pygeum africanum: a bark traditionally used for the prostate.",
        "Zinc, selenium and vitamin B6 complete the formula.",
        "Easy-to-take syrup: 10 ml twice a day after meals.",
        DELIVERY_BENEFIT.en
      ]
    },
    ingredients: {
      ar: "مستخلص البلميط المنشاري (45% أحماض دهنية) 160 ملغ، مستخلص البيجيوم الإفريقي (4:1) 120 ملغ، مستخلص بذور اليقطين 150 ملغ، غلوكونات الزنك 10 ملغ، سيلينيوم 40 ميكروغرام، فيتامين B6 1.5 ملغ، محلول السوربيتول، غليسيرين.",
      fr: "Extrait de saw palmetto (45 % d'acides gras) 160 mg, extrait de Pygeum africanum (4:1) 120 mg, extrait de graines de courge 150 mg, gluconate de zinc 10 mg, sélénium 40 µg, vitamine B6 1,5 mg, solution de sorbitol, glycérine.",
      en: "Saw palmetto extract (45% fatty acids) 160 mg, Pygeum africanum extract (4:1) 120 mg, pumpkin seed extract 150 mg, zinc gluconate 10 mg, selenium 40 µg, vitamin B6 1.5 mg, sorbitol solution, glycerin."
    },
    usageInstructions: {
      ar: "10 مل مرتين فالنهار بعد الماكلة. حرّك القرعة مزيان قبل الاستعمال.",
      fr: "10 ml deux fois par jour, après les repas. Bien agiter avant emploi.",
      en: "10 ml twice a day after meals. Shake well before use."
    },
    warnings: {
      ar: "خاص بالرجال، لا يُنصح به للنساء. لا تستعمله مع أدوية البروستاتا بلا رأي الطبيب. لا تتجاوز الجرعة اليومية الموصى بها. لا يعوّض نظاماً غذائياً متنوعاً ومتوازناً. إلى كنتي كتعاني من مشاكل فالبول (دم، حريق، صعوبة كبيرة) شوف الطبيب. يحتوي على السوربيتول: الإفراط فيه يقدر يكون مليّن. يُحفظ بعيداً عن متناول الأطفال وبعيداً عن الضوء والحرارة والرطوبة.",
      fr: "Réservé à l'homme, déconseillé aux femmes. Ne pas utiliser avec des médicaments pour la prostate sans avis médical. Ne pas dépasser la dose journalière recommandée. Ne se substitue pas à une alimentation variée et équilibrée. En cas de troubles urinaires (sang, brûlures, difficulté importante), consultez un médecin. Contient du sorbitol : une consommation excessive peut avoir un effet laxatif. Tenir hors de portée des enfants, à l'abri de la lumière, de la chaleur et de l'humidité.",
      en: "For men only, not recommended for women. Do not use with prostate medication without medical advice. Do not exceed the recommended daily dose. Not a substitute for a varied and balanced diet. If you have urinary symptoms (blood, burning, major difficulty), see a doctor. Contains sorbitol: excessive consumption may have a laxative effect. Keep out of reach of children, away from light, heat and humidity."
    },
    regulatoryInformation: SUPPLEMENT_REGULATORY
  },

  // Supplier product: Tongkat Ali (Space Seller SKU "tongkat-ali"), 30 capsules.
  "rovanx-maca-max": {
    name: { ar: "Royal Force", fr: "Royal Force", en: "Royal Force" },
    badge: { ar: "30 كبسولة", fr: "30 gélules", en: "30 capsules" },
    tagline: {
      ar: "التونغكات علي الماليزي والجينسنغ: الثنائي الملكي ديال الرجال",
      fr: "Tongkat ali de Malaisie et ginseng : le duo royal de l'homme",
      en: "Malaysian tongkat ali and ginseng: the royal duo for men"
    },
    shortDescription: {
      ar: "Royal Force مكمل غذائي مركّز: 400 ملغ ديال التونغكات علي و200 ملغ ديال الجينسنغ فالجرعة، مع الفلفل الأسود. التونغكات علي نبتة كيستعملوها الرجال فجنوب شرق آسيا من قرون لدعم الطاقة والحيوية.",
      fr: "Royal Force est un complément alimentaire concentré : 400 mg de tongkat ali et 200 mg de ginseng par prise, avec du poivre noir. Le tongkat ali est utilisé depuis des siècles par les hommes d'Asie du Sud-Est pour soutenir énergie et vitalité.",
      en: "Royal Force is a concentrated food supplement: 400 mg tongkat ali and 200 mg ginseng per serving, with black pepper. Tongkat ali has been used for centuries by men in Southeast Asia to support energy and vitality."
    },
    highlights: [
      { icon: "👑", text: { ar: "400 ملغ تونغكات علي", fr: "400 mg de tongkat ali", en: "400 mg tongkat ali" } },
      { icon: "🌿", text: { ar: "+ جينسنغ + فلفل أسود", fr: "+ ginseng + poivre noir", en: "+ ginseng + black pepper" } },
      { icon: "💊", text: { ar: "30 كبسولة: 2 فالنهار", fr: "30 gélules : 2 par jour", en: "30 capsules: 2 a day" } },
      DELIVERY_HIGHLIGHT
    ],
    benefits: {
      ar: [
        "التونغكات علي (Eurycoma longifolia): نبتة معروفة تقليدياً عند الرجال بدعم الطاقة والحيوية والرغبة.",
        "الجينسنغ: من أشهر النباتات التقليدية ضد العيا.",
        "الفلفل الأسود كيتزاد تقليدياً مع المستخلصات النباتية.",
        "تركيبة بسيطة ومركّزة: 3 مكونات فقط، بلا حوايج زايدة.",
        DELIVERY_BENEFIT.ar
      ],
      fr: [
        "Tongkat ali (Eurycoma longifolia) : une plante traditionnellement utilisée par les hommes pour l'énergie, la vitalité et le désir.",
        "Ginseng : l'une des plantes traditionnelles les plus connues contre la fatigue.",
        "Le poivre noir est traditionnellement associé aux extraits de plantes.",
        "Formule simple et concentrée : 3 ingrédients seulement.",
        DELIVERY_BENEFIT.fr
      ],
      en: [
        "Tongkat ali (Eurycoma longifolia): a plant traditionally used by men for energy, vitality and desire.",
        "Ginseng: one of the best-known traditional plants against tiredness.",
        "Black pepper is traditionally combined with plant extracts.",
        "Simple, concentrated formula: just 3 ingredients.",
        DELIVERY_BENEFIT.en
      ]
    },
    ingredients: {
      ar: "للجرعة اليومية (2 كبسولة): مستخلص التونغكات علي 400 ملغ، مستخلص الجينسنغ 200 ملغ، الفلفل الأسود 5 ملغ.",
      fr: "Par dose journalière (2 gélules) : extrait de tongkat ali 400 mg, extrait de ginseng 200 mg, poivre noir 5 mg.",
      en: "Per daily dose (2 capsules): tongkat ali extract 400 mg, ginseng extract 200 mg, black pepper 5 mg."
    },
    usageInstructions: {
      ar: "2 كبسولة فاليوم بعد الماكلة مع كاس ديال الما. العلبة (30 كبسولة) كتكفي 15 يوم.",
      fr: "2 gélules par jour après le repas, avec un verre d'eau. La boîte (30 gélules) dure 15 jours.",
      en: "2 capsules a day after a meal, with a glass of water. One box (30 capsules) lasts 15 days."
    },
    warnings: CAPSULE_WARNINGS,
    regulatoryInformation: SUPPLEMENT_REGULATORY
  },

  // Supplier product: Ginseng (Space Seller SKU "ginseng30"), 30 capsules.
  "rovanx-ginseng": {
    name: { ar: "Testo Drive", fr: "Testo Drive", en: "Testo Drive" },
    badge: { ar: "30 كبسولة", fr: "30 gélules", en: "30 capsules" },
    tagline: {
      ar: "جوج أنواع ديال الجينسنغ + الروديولا: طاقة وتركيز ومقاومة للضغط",
      fr: "Deux ginsengs + rhodiola : énergie, concentration et résistance au stress",
      en: "Two ginsengs + rhodiola: energy, focus and stress resilience"
    },
    shortDescription: {
      ar: "Testo Drive مكمل غذائي كيجمع الجينسنغ الأحمر الكوري والجينسنغ السيبيري والروديولا. نباتات معروفة تقليدياً بمساعدة الجسم يتأقلم مع الضغط والعيا، باش تبقى مركّز ونشيط فالخدمة وفالرياضة.",
      fr: "Testo Drive est un complément alimentaire qui associe ginseng rouge coréen, ginseng de Sibérie et rhodiola. Des plantes traditionnellement utilisées pour aider l'organisme à faire face au stress et à la fatigue, pour rester concentré et actif.",
      en: "Testo Drive is a food supplement combining Korean red ginseng, Siberian ginseng and rhodiola. Plants traditionally used to help the body cope with stress and tiredness, so you stay focused and active."
    },
    highlights: [
      { icon: "⚡", text: { ar: "طاقة وتركيز", fr: "Énergie et concentration", en: "Energy and focus" } },
      { icon: "🧘", text: { ar: "مقاومة الضغط والعيا", fr: "Face au stress et à la fatigue", en: "Stress and fatigue support" } },
      { icon: "🌿", text: { ar: "جينسنغ كوري + سيبيري + روديولا", fr: "Ginseng coréen + Sibérie + rhodiola", en: "Korean + Siberian ginseng + rhodiola" } },
      DELIVERY_HIGHLIGHT
    ],
    benefits: {
      ar: [
        "الجينسنغ الأحمر الكوري: من أشهر النباتات التقليدية لدعم الطاقة والحيوية.",
        "الجينسنغ السيبيري والروديولا: نباتات \"متكيّفة\" كتستعمل تقليدياً باش الجسم يقاوم الضغط والعيا.",
        "باش تبقى مركّز فالخدمة ونشيط فالرياضة.",
        "تركيبة نباتية: 3 مستخلصات بلا منبّهات صناعية.",
        DELIVERY_BENEFIT.ar
      ],
      fr: [
        "Ginseng rouge coréen : l'une des plantes traditionnelles les plus connues pour l'énergie et la vitalité.",
        "Ginseng de Sibérie et rhodiola : des plantes « adaptogènes » utilisées traditionnellement face au stress et à la fatigue.",
        "Pour rester concentré au travail et actif au sport.",
        "Formule végétale : 3 extraits, sans stimulant de synthèse.",
        DELIVERY_BENEFIT.fr
      ],
      en: [
        "Korean red ginseng: one of the best-known traditional plants for energy and vitality.",
        "Siberian ginseng and rhodiola: \"adaptogenic\" plants traditionally used against stress and tiredness.",
        "Stay focused at work and active in sport.",
        "Plant-based formula: 3 extracts, no synthetic stimulants.",
        DELIVERY_BENEFIT.en
      ]
    },
    ingredients: {
      ar: "مستخلص الجينسنغ الأحمر الكوري 250 ملغ، مستخلص الجينسنغ السيبيري 150 ملغ، مستخلص الروديولا 100 ملغ.",
      fr: "Extrait de ginseng rouge coréen 250 mg, extrait de ginseng de Sibérie 150 mg, extrait de rhodiola 100 mg.",
      en: "Korean red ginseng extract 250 mg, Siberian ginseng extract 150 mg, rhodiola extract 100 mg."
    },
    usageInstructions: {
      ar: "كبسولة وحدة فالصباح وكبسولة وحدة فالعشية بعد الماكلة، مع كاس ديال الما (2 فالنهار). العلبة ديال 30 كبسولة كتكفي 15 يوم.",
      fr: "1 gélule le matin et 1 gélule le soir après le repas, avec un verre d'eau (2 par jour). Une boîte de 30 gélules dure 15 jours.",
      en: "1 capsule in the morning and 1 in the evening after a meal, with a glass of water (2 a day). A 30-capsule box lasts 15 days."
    },
    warnings: {
      ar: CAPSULE_WARNINGS.ar + " لا يُنصح به لمن عندو ضغط الدم المرتفع غير المعالج أو مشاكل النوم.",
      fr: CAPSULE_WARNINGS.fr + " Déconseillé en cas d'hypertension non traitée ou de troubles du sommeil.",
      en: CAPSULE_WARNINGS.en + " Not recommended with untreated high blood pressure or sleep problems."
    },
    regulatoryInformation: SUPPLEMENT_REGULATORY
  },

  // Supplier product: men's massage oil (hidden in the Space Seller catalog). Cosmetic, not a supplement.
  // TODO: replace ingredients with the INCI list from the supplier label once received.
  "rovanx-control-oil": {
    name: { ar: "Control Flow", fr: "Control Flow", en: "Control Flow" },
    badge: { ar: "زيت تدليك 60 مل", fr: "Huile de massage 60 ml", en: "60 ml massage oil" },
    tagline: {
      ar: "زيت تدليك خاص بالرجال، للعناية والإحساس بالدفء والراحة",
      fr: "Une huile de massage pour homme, pour le soin et une sensation de chaleur",
      en: "A men's massage oil for care and a warming, comfortable feel"
    },
    shortDescription: {
      ar: "Control Flow زيت تدليك للاستعمال الخارجي، بزيوت نباتية كتعطي إحساس بالدفء والراحة. منتج تجميلي ماشي دواء. استعملو بقطرات قليلة وجرّبو على بلاصة صغيرة قبل أول استعمال.",
      fr: "Control Flow est une huile de massage à usage externe, à base d'huiles végétales qui procurent une sensation de chaleur et de confort. Produit cosmétique, ce n'est pas un médicament. Quelques gouttes suffisent ; faites un test sur une petite zone avant la première utilisation.",
      en: "Control Flow is a massage oil for external use, with plant oils that give a warming, comfortable feel. A cosmetic product, not a medicine. A few drops are enough; patch-test a small area before first use."
    },
    highlights: [
      { icon: "💧", text: { ar: "زيت تدليك 60 مل", fr: "Huile de massage 60 ml", en: "60 ml massage oil" } },
      { icon: "🌿", text: { ar: "زيوت نباتية", fr: "Huiles végétales", en: "Plant oils" } },
      { icon: "🔒", text: { ar: "للاستعمال الخارجي فقط", fr: "Usage externe uniquement", en: "External use only" } },
      DELIVERY_HIGHLIGHT
    ],
    benefits: {
      ar: [
        "إحساس بالدفء والراحة مع تدليك خفيف.",
        "قطرات قليلة كتكفي: القرعة كتدوم.",
        "قرعة 60 مل بقطّارة.",
        DELIVERY_BENEFIT.ar
      ],
      fr: [
        "Sensation de chaleur et de confort avec un massage doux.",
        "Quelques gouttes suffisent : le flacon dure longtemps.",
        "Flacon de 60 ml avec compte-gouttes.",
        DELIVERY_BENEFIT.fr
      ],
      en: [
        "A warming, comfortable feel with a gentle massage.",
        "A few drops are enough: the bottle lasts.",
        "60 ml bottle with dropper.",
        DELIVERY_BENEFIT.en
      ]
    },
    ingredients: {
      ar: "زيوت ومستخلصات نباتية. اللائحة الكاملة ديال المكونات مكتوبة على العبوة.",
      fr: "Huiles et extraits végétaux. La liste complète des ingrédients figure sur l'emballage.",
      en: "Plant oils and extracts. The full ingredient list is printed on the pack."
    },
    usageInstructions: {
      ar: "حط 3 حتى 5 قطرات ودلّك بشوية حتى يتشرب. للاستعمال الخارجي فقط.",
      fr: "Appliquer 3 à 5 gouttes et masser doucement jusqu'à absorption. Usage externe uniquement.",
      en: "Apply 3 to 5 drops and massage gently until absorbed. External use only."
    },
    warnings: {
      ar: "للاستعمال الخارجي فقط. جرّب على بلاصة صغيرة ديال الجلد 24 ساعة قبل أول استعمال. ما تحطوش على جلد مجروح أو محمّر، وبعّدو على العينين. حبس الاستعمال إلى وقع حكة أو حريق. ما تستعملوش مع الواقي الذكري (الزيت يقدر يضعف اللاتكس). يُحفظ بعيداً عن متناول الأطفال.",
      fr: "Usage externe uniquement. Faire un test sur une petite zone de peau 24 h avant la première utilisation. Ne pas appliquer sur une peau lésée ou irritée, éviter le contact avec les yeux. Arrêter en cas de démangeaison ou de brûlure. Ne pas utiliser avec un préservatif en latex (l'huile peut l'abîmer). Tenir hors de portée des enfants.",
      en: "External use only. Patch-test a small area of skin 24 h before first use. Do not apply to broken or irritated skin; avoid contact with eyes. Stop if itching or burning occurs. Do not use with latex condoms (oil can damage latex). Keep out of reach of children."
    },
    regulatoryInformation: {
      ar: "منتج تجميلي للاستعمال الخارجي، ماشي دواء. المعلومات القانونية الكاملة (المصنّع، رقم الحصة وتاريخ الصلاحية) مكتوبة على العبوة.",
      fr: "Produit cosmétique à usage externe, ce n'est pas un médicament. Les mentions légales complètes (fabricant, lot et date limite) figurent sur l'emballage.",
      en: "Cosmetic product for external use, not a medicine. Full legal information (manufacturer, batch and expiry date) is printed on the pack."
    }
  },

  // Supplier product: Vital Boost Protein (Space Seller SKU "pro-testo250g"), 250 g powder.
  "rovanx-vital-protein": {
    name: { ar: "Vital Protein", fr: "Vital Protein", en: "Vital Protein" },
    badge: { ar: "250 غ", fr: "250 g", en: "250 g" },
    tagline: {
      ar: "بروتين مصل اللبن مع الماكا والجينسنغ الأحمر: طاقة وقوة للرجال",
      fr: "Whey, maca et ginseng rouge : énergie et force pour l'homme",
      en: "Whey, maca and red ginseng: energy and strength for men"
    },
    shortDescription: {
      ar: "Vital Protein مكمل غذائي على شكل مسحوق، كيجمع بروتين مصل اللبن (Whey) مع الماكا والجينسنغ الأحمر وL-أرجينين والزنك وفيتامين B12. البروتين كيساهم فالحفاظ على الكتلة العضلية ونموها، وفيتامين B12 كيساهم فتقليل التعب.",
      fr: "Vital Protein est un complément alimentaire en poudre qui associe protéine de lactosérum (whey), maca, ginseng rouge, L-arginine, zinc et vitamine B12. Les protéines contribuent au maintien et à l'augmentation de la masse musculaire ; la vitamine B12 contribue à réduire la fatigue.",
      en: "Vital Protein is a powdered food supplement combining whey protein with maca, red ginseng, L-arginine, zinc and vitamin B12. Protein contributes to the growth and maintenance of muscle mass; vitamin B12 contributes to the reduction of tiredness and fatigue."
    },
    highlights: [
      { icon: "💪", text: { ar: "بروتين Whey", fr: "Protéine whey", en: "Whey protein" } },
      { icon: "🌿", text: { ar: "+ ماكا + جينسنغ أحمر", fr: "+ maca + ginseng rouge", en: "+ maca + red ginseng" } },
      { icon: "🥤", text: { ar: "مسحوق 250 غ", fr: "Poudre 250 g", en: "250 g powder" } },
      DELIVERY_HIGHLIGHT
    ],
    benefits: {
      ar: [
        "البروتين كيساهم فالحفاظ على الكتلة العضلية ونموها.",
        "الماكا والجينسنغ الأحمر: نباتات معروفة تقليدياً بدعم الطاقة والحيوية عند الرجال.",
        "الزنك وفيتامين B12 كيكمّلو التركيبة.",
        "ساهل: كتخلطو مع الما أو الحليب فالصباح أو قبل الرياضة.",
        DELIVERY_BENEFIT.ar
      ],
      fr: [
        "Les protéines contribuent au maintien et à l'augmentation de la masse musculaire.",
        "Maca et ginseng rouge : des plantes traditionnellement utilisées pour l'énergie et la vitalité masculines.",
        "Zinc et vitamine B12 complètent la formule.",
        "Pratique : à mélanger à de l'eau ou du lait, le matin ou avant le sport.",
        DELIVERY_BENEFIT.fr
      ],
      en: [
        "Protein contributes to the growth and maintenance of muscle mass.",
        "Maca and red ginseng: plants traditionally used for male energy and vitality.",
        "Zinc and vitamin B12 complete the formula.",
        "Easy: mix with water or milk, in the morning or before training.",
        DELIVERY_BENEFIT.en
      ]
    },
    ingredients: {
      ar: "بروتين مصل اللبن (Whey)، مستخلص الماكا 10:1، مستخلص الجينسنغ الأحمر 4%، L-أرجينين، بيسغليسينات الزنك، فيتامين B12، صمغ عربي، نكهة طبيعية، مُحلّي طبيعي: ستيفيا. يحتوي على الحليب.",
      fr: "Protéine de lactosérum (whey), extrait de maca 10:1, extrait de ginseng rouge 4 %, L-arginine, bisglycinate de zinc, vitamine B12, gomme arabique, arôme naturel, édulcorant naturel : stévia. Contient du lait.",
      en: "Whey protein, maca extract 10:1, red ginseng extract 4%, L-arginine, zinc bisglycinate, vitamin B12, gum arabic, natural flavouring, natural sweetener: stevia. Contains milk."
    },
    // The supplier template gives two doses (3-5 g and 5-10 g). Confirm with Space Seller.
    usageInstructions: {
      ar: "ملعقة واحدة فاليوم فـ 200 مل ديال الما أو الحليب، فالصباح أو قبل الرياضة. تبّع الجرعة المكتوبة على العبوة.",
      fr: "Une cuillère par jour dans 200 ml d'eau ou de lait, le matin ou avant le sport. Respectez la dose indiquée sur l'emballage.",
      en: "One scoop a day in 200 ml of water or milk, in the morning or before training. Follow the dose printed on the pack."
    },
    warnings: {
      ar: CAPSULE_WARNINGS.ar + " يحتوي على الحليب: لا يُنصح به في حالة الحساسية من الحليب.",
      fr: CAPSULE_WARNINGS.fr + " Contient du lait : déconseillé en cas d'allergie au lait.",
      en: CAPSULE_WARNINGS.en + " Contains milk: not suitable if you are allergic to milk."
    },
    regulatoryInformation: SUPPLEMENT_REGULATORY
  }
};

export const BUNDLE_TRANSLATIONS: Record<string, BundleTranslation> = {
  "rovanx-pack-puissance": {
    name: { ar: "Pack Puissance & Contrôle", fr: "Pack Puissance & Contrôle", en: "Power & Control Pack" },
    badge: { ar: "⭐ الأكثر طلباً", fr: "⭐ Meilleure vente", en: "⭐ Best-seller" },
    description: {
      ar: "الباك الكامل: كبسولات Vitality Ultra (ماكا + جينسنغ أحمر) للطاقة والحيوية + زيت التدليك Control Flow للعناية والراحة.",
      fr: "Le pack complet : gélules Vitality Ultra (maca + ginseng rouge) pour l'énergie et la vitalité + huile de massage Control Flow pour le soin et le confort.",
      en: "The complete pack: Vitality Ultra capsules (maca + red ginseng) for energy and vitality + Control Flow massage oil for care and comfort."
    }
  },
  "rovanx-men-pack": {
    name: { ar: "Men Pack", fr: "Men Pack", en: "Men Pack" },
    badge: { ar: "👑 الثنائي الملكي", fr: "👑 Duo royal", en: "👑 Royal duo" },
    description: {
      ar: "الثنائي: Vitality Ultra (ماكا + جينسنغ أحمر) + Royal Force (تونغكات علي + جينسنغ) لدعم الطاقة والحيوية.",
      fr: "Le duo : Vitality Ultra (maca + ginseng rouge) + Royal Force (tongkat ali + ginseng) pour soutenir énergie et vitalité.",
      en: "The duo: Vitality Ultra (maca + red ginseng) + Royal Force (tongkat ali + ginseng) to support energy and vitality."
    }
  },
  "rovanx-men-plus-pack": {
    name: { ar: "Men Plus Pack", fr: "Men Plus Pack", en: "Men Plus Pack" },
    badge: { ar: "👑 الباك الملكي 3 في 1 (توفير 200 DH)", fr: "👑 Pack royal 3-en-1 (-200 DH)", en: "👑 Royal 3-in-1 pack (save 200 DH)" },
    description: {
      ar: "الباك الملكي 3 في 1: الماكا، التونغكات علي والجينسنغ لدعم الطاقة والحيوية والتركيز طول النهار.",
      fr: "Le pack royal 3-en-1 : maca, tongkat ali et ginseng pour soutenir énergie, vitalité et concentration au quotidien.",
      en: "The royal 3-in-1 pack: maca, tongkat ali and ginseng to support energy, vitality and focus every day."
    }
  },
  "rovanx-prostate-energie-pack": {
    name: { ar: "Pack Santé Prostate & Énergie", fr: "Pack Santé Prostate & Énergie", en: "Prostate Health & Energy Pack" },
    badge: { ar: "🛡️ باك البروستاتا والطاقة", fr: "🛡️ Pack prostate & énergie", en: "🛡️ Prostate & energy pack" },
    description: {
      ar: "Prosta Guard لدعم صحة البروستاتا وراحة المسالك البولية + Testo Drive (جينسنغ + روديولا) للطاقة طول النهار.",
      fr: "Prosta Guard pour le bien-être de la prostate et le confort urinaire + Testo Drive (ginseng + rhodiola) pour l'énergie au quotidien.",
      en: "Prosta Guard for prostate wellbeing and urinary comfort + Testo Drive (ginseng + rhodiola) for everyday energy."
    }
  }
};

export function getLocalizedProduct(slug: string, locale: SupportedLocale) {
  const trans = PRODUCT_TRANSLATIONS[slug];
  if (!trans) return null;
  return {
    name: trans.name[locale] || trans.name.fr,
    badge: trans.badge[locale] || trans.badge.fr,
    tagline: trans.tagline[locale] || trans.tagline.fr,
    shortDescription: trans.shortDescription[locale] || trans.shortDescription.fr,
    highlights: (trans.highlights || []).map((h) => ({
      icon: h.icon,
      text: h.text[locale] || h.text.fr
    })),
    benefits: trans.benefits?.[locale] || trans.benefits?.fr || [],
    ingredients: trans.ingredients?.[locale] || trans.ingredients?.fr || null,
    usageInstructions: trans.usageInstructions?.[locale] || trans.usageInstructions?.fr || null,
    warnings: trans.warnings?.[locale] || trans.warnings?.fr || null,
    regulatoryInformation: trans.regulatoryInformation?.[locale] || trans.regulatoryInformation?.fr || null
  };
}

export function getLocalizedBundle(slug: string, locale: SupportedLocale) {
  const trans = BUNDLE_TRANSLATIONS[slug];
  if (!trans) return null;
  return {
    name: trans.name[locale] || trans.name.fr,
    badge: trans.badge[locale] || trans.badge.fr,
    description: trans.description[locale] || trans.description.fr
  };
}
