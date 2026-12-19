export type LegalBlock = { heading?: string; text: string };

export type LegalSection = {
  titleFr: string;
  titleAr: string;
  titleEn?: string;
  badgeFr: string;
  badgeAr: string;
  badgeEn?: string;
  contentFr: LegalBlock[];
  contentAr: LegalBlock[];
  contentEn?: LegalBlock[];
};

// TODO(legal): fill in the company details before launch. Every "[...]" value is shown as-is on the site.
// Legal texts drafted on 2026-12-18 (laws 31-08 and 09-08); have them reviewed by a Moroccan lawyer.
export const LEGAL_ENTITY = {
  companyName: "[RAISON SOCIALE]",
  legalForm: "[FORME JURIDIQUE]",
  capital: "[CAPITAL]",
  address: "[ADRESSE DU SIÈGE]",
  rc: "[RC VILLE / N°]",
  taxId: "[IF]",
  ice: "[ICE]",
  patente: "[PATENTE]",
  publicationDirector: "[NOM DU DIRECTEUR DE LA PUBLICATION]",
  email: "contact@rovanx.com",
  whatsapp: "[NUMÉRO WHATSAPP]",
  host: "[HÉBERGEUR ET ADRESSE]",
  cndp: "[N° DE DÉCLARATION CNDP]",
  courts: "[VILLE]",
  carrier: "[SOCIÉTÉ DE LIVRAISON]",
    returnShippingCost: "[FRAIS DE RETOUR EN CAS DE RÉTRACTATION : À LA CHARGE DU CLIENT / OFFERTS]",
  refundMethod: "[VIREMENT BANCAIRE / WAFACASH / CASH PLUS]",
  dataRetention: "[3 ans après la dernière commande]"
} as const;

const E = LEGAL_ENTITY;

export const legalContent: Record<string, LegalSection> = {
  shipping: {
    titleFr: "Politique de livraison",
    titleAr: "سياسة التوصيل",
    titleEn: "Delivery policy",
    badgeFr: "Livraison partout au Maroc",
    badgeAr: "توصيل لجميع المدن المغربية",
    badgeEn: "Delivery across Morocco",
    contentFr: [
      { heading: "1. Zones et délais", text: "Nous livrons partout au Maroc. Délai indicatif : 24 à 48 heures ouvrables dans les grandes villes, 2 à 5 jours ouvrables ailleurs. Ces délais peuvent varier selon le transporteur et la période." },
      { heading: "2. Frais de livraison", text: "Livraison gratuite partout au Maroc. Le montant total à payer vous est confirmé lors de l'appel de confirmation, avant l'envoi." },
      { heading: "3. Paiement à la livraison", text: "Vous payez en espèces au livreur, à la remise du colis. Aucun paiement n'est demandé en ligne." },
      { heading: "4. Confirmation de la commande", text: "Après votre commande, nous vous appelons ou vous écrivons sur WhatsApp pour confirmer votre adresse et vos produits avant l'envoi." },
      { heading: "5. Tentatives de livraison", text: "Le livreur fait jusqu'à 2 tentatives. Si vous restez injoignable, le colis nous revient et la commande est annulée." },
      { heading: "6. Discrétion", text: "Votre colis est neutre et fermé, sans nom de produit visible à l'extérieur." }
    ],
    contentAr: [
      { heading: "1. المناطق والآجال", text: "نوصّل لجميع مدن المغرب. الأجل التقريبي: من 24 إلى 48 ساعة عمل في المدن الكبرى، ومن 2 إلى 5 أيام عمل في باقي المناطق. قد تتغير هذه الآجال حسب شركة التوصيل والفترة." },
      { heading: "2. مصاريف التوصيل", text: "التوصيل مجاني لجميع المدن المغربية. المبلغ الإجمالي يُؤكَّد لك خلال مكالمة التأكيد قبل الشحن." },
      { heading: "3. الدفع عند الاستلام", text: "تدفع نقداً لموزع التوصيل عند تسليم الطرد. لا يُطلب منك أي دفع عبر الإنترنت." },
      { heading: "4. تأكيد الطلب", text: "بعد طلبك، نتصل بك أو نراسلك عبر واتساب لتأكيد العنوان والمنتجات قبل الشحن." },
      { heading: "5. محاولات التوصيل", text: "يقوم الموزع بمحاولتين على الأكثر. إذا تعذّر الاتصال بك، يعود الطرد ويُلغى الطلب." },
      { heading: "6. السرية", text: "طردك عادي ومغلق، بدون اسم المنتج من الخارج." }
    ],
    contentEn: [
      { heading: "1. Areas and delivery times", text: "We deliver everywhere in Morocco. Typical time: 24 to 48 working hours in major cities, 2 to 5 working days elsewhere. Times may vary with the courier and the season." },
      { heading: "2. Delivery fees", text: "Free delivery everywhere in Morocco. The total amount is confirmed during the confirmation call, before shipping." },
      { heading: "3. Cash on delivery", text: "You pay the courier in cash when you receive the parcel. No online payment is ever requested." },
      { heading: "4. Order confirmation", text: "After you order, we call you or message you on WhatsApp to confirm your address and products before shipping." },
      { heading: "5. Delivery attempts", text: "The courier makes up to 2 attempts. If you cannot be reached, the parcel comes back to us and the order is cancelled." },
      { heading: "6. Discretion", text: "Your parcel is plain and sealed, with no product name on the outside." }
    ]
  },
  returns: {
    titleFr: "Retours et remboursement",
    titleAr: "الإرجاع واسترجاع المبلغ",
    titleEn: "Returns and refunds",
    badgeFr: "14 jours pour changer d'avis",
    badgeAr: "14 يوماً لتغيير رأيك",
    badgeEn: "14 days to change your mind",
    contentFr: [
      { heading: "1. Refus à la livraison", text: "Vous pouvez refuser le colis devant le livreur sans rien payer." },
      { heading: "2. Droit de rétractation", text: "Vous disposez de 14 jours après réception pour nous retourner un produit non ouvert, scellé et dans son emballage d'origine, sans avoir à vous justifier (la loi n° 31-08 prévoit un minimum de 7 jours). Pour des raisons d'hygiène et de sécurité, un produit ouvert ne peut pas être repris, sauf s'il est défectueux." },
      { heading: "3. Produit abîmé, erroné ou périmé", text: "Signalez-le-nous dans les 48 heures avec une photo. Nous l'échangeons ou le remboursons, et les frais de retour sont à notre charge." },
      { heading: "4. Comment faire un retour", text: `Contactez-nous sur WhatsApp au ${E.whatsapp} ou par e-mail à ${E.email} avec votre numéro de commande. Nous organisons l'enlèvement ou vous indiquons l'adresse de retour. ${E.returnShippingCost}.` },
      { heading: "5. Remboursement", text: `Le remboursement est fait dans un délai maximum de 15 jours après réception du retour, par ${E.refundMethod}.` }
    ],
    contentAr: [
      { heading: "1. الرفض عند التسليم", text: "يمكنك رفض الطرد أمام موزع التوصيل دون أداء أي شيء." },
      { heading: "2. حق التراجع", text: "لديك 14 يوماً بعد الاستلام لإرجاع منتج غير مفتوح، بختمه وفي علبته الأصلية، دون الحاجة إلى تبرير (القانون رقم 31.08 ينص على 7 أيام كحد أدنى). لأسباب صحية وأمنية، لا يُقبل المنتج المفتوح إلا إذا كان معيباً." },
      { heading: "3. منتج تالف أو خاطئ أو منتهي الصلاحية", text: "أخبرنا خلال 48 ساعة مع صورة. نستبدله أو نردّ لك المبلغ، ومصاريف الإرجاع علينا." },
      { heading: "4. طريقة الإرجاع", text: `تواصل معنا عبر واتساب على ${E.whatsapp} أو عبر البريد ${E.email} مع رقم الطلب. ننظّم استرجاع الطرد أو نعطيك عنوان الإرجاع. ${E.returnShippingCost}.` },
      { heading: "5. استرجاع المبلغ", text: `يتم استرجاع المبلغ خلال 15 يوماً كحد أقصى بعد وصول المنتج المرجع، عبر ${E.refundMethod}.` }
    ],
    contentEn: [
      { heading: "1. Refusal on delivery", text: "You can refuse the parcel in front of the courier and pay nothing." },
      { heading: "2. Right of withdrawal", text: "You have 14 days after receipt to return an unopened, sealed product in its original packaging, with no reason needed (Law 31-08 sets a minimum of 7 days). For hygiene and safety reasons, opened products cannot be returned unless faulty." },
      { heading: "3. Damaged, wrong or expired product", text: "Tell us within 48 hours with a photo. We replace or refund it and pay the return costs." },
      { heading: "4. How to return", text: `Contact us on WhatsApp at ${E.whatsapp} or by email at ${E.email} with your order number. We arrange pickup or give you the return address. ${E.returnShippingCost}.` },
      { heading: "5. Refund", text: `Refunds are made within 15 days at most after we receive the return, by ${E.refundMethod}.` }
    ]
  },
  faq: {
    titleFr: "Foire Aux Questions (FAQ)",
    titleAr: "الأسئلة الشائعة",
    badgeFr: "Réponses Rapides & Claires",
    badgeAr: "إجابات واضحة وسريعة",
    contentFr: [
      {
        heading: "1. Comment puis-je passer commande ?",
        text: "Il vous suffit de sélectionner votre produit ou pack, de renseigner votre nom, votre numéro de téléphone et votre ville sur notre formulaire, puis de cliquer sur 'Commander'. Vous n'avez besoin d'aucun compte ni de carte bancaire."
      },
      {
        heading: "2. Quand et comment vais-je recevoir ma commande ?",
        text: "Dès réception de votre commande, notre service client vous appelle pour confirmer votre adresse et vos disponibilités. La livraison s'effectue sous 24h pour les grandes villes (Casablanca, Rabat, Marrakech, Tanger, Fès, Agadir...) et sous 48h pour les autres localités."
      },
      {
        heading: "3. Comment se passe le paiement ?",
        text: "Le paiement s'effectue intégralement en espèces lors de la livraison (Cash on Delivery). Vous ne payez rien à l'avance en ligne. Vous réglez directement le livreur au moment où il vous remet votre colis en main propre."
      },
      {
        heading: "4. Puis-je vérifier mon colis avant de payer ?",
        text: "Oui, absolument. Nos partenaires livreurs vous permettent de vérifier l'intégrité de votre colis scellé avant d'effectuer le paiement en toute sérénité."
      },
      {
        heading: "5. Les produits ROVANX sont-ils naturels et sûrs ?",
        text: "Oui. Nos formules sont développées à base d'extraits naturels concentrés reconnus pour la santé et la vitalité masculine (Maca péruvienne, Panax Ginseng, Zinc chélaté, Magnésium biodisponible, Saw Palmetto). Tous nos ingrédients respectent scrupuleusement les normes de pureté et d'innocuité."
      },
      {
        heading: "6. Comment utiliser les compléments pour une efficacité optimale ?",
        text: "La posologie recommandée est détaillée sur chaque boîte (généralement 1 à 2 gélules par jour avec un grand verre d'eau au cours d'un repas). Pour ressentir pleinement les bénéfices sur la vitalité et l'endurance, nous conseillons une cure régulière de 30 à 60 jours."
      },
      {
        heading: "7. La livraison est-elle discrète ?",
        text: "La discrétion est garantie à 100%. Votre commande est expédiée dans un colis neutre, rigoureusement scellé, sans aucun logo extérieur ni mention du contenu."
      },
      {
        heading: "8. Comment contacter le support en cas de question ?",
        text: "Notre équipe est joignable directement par WhatsApp et par téléphone 6 jours sur 7 pour vous conseiller, suivre votre colis ou répondre à vos interrogations avant et après votre commande."
      }
    ],
    contentAr: [
      {
        heading: "1. كيفاش نقدر ندوز الطلب ديالي؟",
        text: "الأمر سهل جداً وبسيط: كتختار المنتج أو الباقة اللي بغيتي، كتعمر الاسم ورقم الهاتف والمدينة فـ الاستمارة وكتكليكي على 'تأكيد الطلب'. ما كتحتاج لا تسجل حساب ولا تدخل بطاقة بنكية."
      },
      {
        heading: "2. فوقاش وكيفاش كيوصلني الكولي؟",
        text: "غير كتوصلنا الطلبية ديالك، كيتصل بيك مستشار من فريقنا لتأكيد العنوان وتحديد وقت التسليم المناسب ليك. كيوصلك الطرد فـ ظرف 24 ساعة فـ المدن الكبرى (الدار البيضاء، الرباط، مراكش، طنجة، فاس، أكادير...) وفـ ظرف 48 ساعة لباقي المدن والمناطق."
      },
      {
        heading: "3. كيفاش كيكون الخلاص؟",
        text: "الخلاص كيكون نقداً عند الاستلام 100% (Cash on Delivery). ما كتخلص حتى درهم عبر الإنترنت، حتى كيجيب ليك الموزع الطرد ديالك حتى لـ عند باب الدار أو مكان العمل عاد كتخلصو."
      },
      {
        heading: "4. واش نقدر نقلب الكولي قبل ما نخلص؟",
        text: "بكل تأكيد. الموزعين الشركاء ديالنا كيعطيوك الوقت باش تفحص الطرد وتتأكد من سلامة العلبة والختم الخارجي قبل ما تسلم المبلغ."
      },
      {
        heading: "5. واش منتجات ROVANX طبيعية وآمنة؟",
        text: "نعم، جميع تركيبات ROVANX مطورة بخلاصات طبيعية عالية الجودة مخصصة لصحة وحيوية الرجل (مثل جذور الماكا، الجينسنغ، الزنك، المغنيسيوم، وخلاصات البلميط المنشاري). نعتمد على مكونات نقية وآمنة تماماً للاستعمال اليومي."
      },
      {
        heading: "6. كيفاش نستعمل المنتج باش يعطيني أحسن نتيجة؟",
        text: "طريقة الاستعمال موضحة بوضوح فـ ظهر كل علبة (عادة كبسولة إلى كبسولتين يومياً مع كأس كبير من الماء مع الأكل). وللحصول على أفضل النتائج فـ النشاط والطاقة، كنصحو ببرنامج منتظم ما بين 30 إلى 60 يوماً."
      },
      {
        heading: "7. واش التوصيل كيكون سري وكيحترم الخصوصية؟",
        text: "السرية التامة مضمونة 100%. الطرد كيوصلك فـ كرطونة عادية محكمة الإغلاق، بدون أي صور أو كتابة من الخارج تبين شنو كاين لداخل."
      },
      {
        heading: "8. كيفاش نتواصل معاكم إلى كان عندي أي سؤال بعد الشراء؟",
        text: "فريق خدمة الزبناء ديالنا فـ المغرب رهن إشارتك مباشرة عبر الواتساب والمكالمات الهاتفية 6 أيام فـ الأسبوع، باش نجاوبوك على أي استفسار ونتبعو معاك طلبيتك خطوة بخطوة."
      }
    ]
  },

  about: {
    titleFr: "À Propos de ROVANX",
    titleAr: "من نحن - قصة علامة ROVANX",
    badgeFr: "L'Excellence & La Vitalité Masculine",
    badgeAr: "التميز والعناية بحيوية الرجل",
    contentFr: [
      {
        heading: "Notre Mission & Vision",
        text: "ROVANX est née d'une conviction profonde : chaque homme moderne mérite d'avoir accès à des solutions de bien-être haut de gamme, naturelles et efficaces pour soutenir son énergie, son endurance et son équilibre quotidien au Maroc. Face aux rythmes de vie exigeants et au stress, nous concevons des formules ciblées pour accompagner l'homme à chaque étape de sa vie."
      },
      {
        heading: "Nos 3 Piliers d'Excellence",
        text: "1. Ingrédients nobles & titrés : Nous sélectionnons des extraits botaniques et minéraux de premier choix (Maca, Ginseng, Minéraux chélatés) pour une biodisponibilité maximale. \n2. Sécurité & Pureté : Des procédés de fabrication rigoureux, sans additifs superflus ni substances controversées. \n3. Proximité & Discrétion : Une logistique locale ultra-rapide et un respect absolu de votre vie privée."
      },
      {
        heading: "Pourquoi choisir ROVANX au Maroc ?",
        text: "Nous combinons la puissance des meilleures plantes adaptogènes avec une compréhension fine des besoins de l'homme marocain : pas d'attente d'importation interminable, pas de paiement risqué par carte bancaire, mais un service irréprochable avec livraison express et paiement direct en dirhams à la réception."
      },
      {
        heading: "Un Engagement envers Votre Confiance",
        text: "Nous ne promettons pas de miracles éphémères, mais des solutions de fond sérieuses et scientifiquement documentées pour vous aider à retrouver votre pleine forme, votre vitalité et votre sérénité au quotidien."
      }
    ],
    contentAr: [
      {
        heading: "رسالتنا ورؤيتنا",
        text: "تأسست علامة ROVANX انطلاقاً من إيمان قوي بأن كل رجل يستحق الحصول على حلول صحية راقية، طبيعية وفعالة لمساعدته على الحفاظ على نشاطه، حيويته وتوازنه اليومي. في ظل ضغوطات العمل والحياة اليومية، نبتكر تركيبات متطورة ومدروسة ترافق الرجل في روتينه الصحي لتعزيز طاقته وثقته بنفسه."
      },
      {
        heading: "ركائز التميز لدى ROVANX",
        text: "1. مكونات طبيعية منتقاة بعناية: نعتمد على أفضل الخلاصات النباتية والمعادن الأساسية (الماكا، الجينسنغ، الزنك، المغنيسيوم) لضمان أقصى درجات الامتصاص والفعالية.\n2. السلامة والنقاء: معايير تصنيع صارمة، وخلو تام من أي مواد كيميائية ضارة أو إضافات غير ضرورية.\n3. القرب والسرية: خدمة توصيل محلية سريعة واحترام مطلق لخصوصية عملائنا الكرام."
      },
      {
        heading: "علاش تختار ROVANX فـ المغرب؟",
        text: "كنوفرو ليك الجودة العالمية فـ قلب المغرب بلا ما تسنى شهور ديال الشحن من الخارج وبلا مخاطر الأداء بالبطاقة البنكية: كتوصلك طلبيتك حتى للباب فـ ظرف 24-48 ساعة، ومغلفة بكل سرية، وكتخلص نقداً عند الاستلام بعد معاينة الطرد."
      },
      {
        heading: "التزامنا بالثقة والشفافية",
        text: "فـ ROVANX لا نبيع أوهاماً أو وعوداً سحرية غير واقعية، بل نقدم مكملات غذائية مدروسة ومبنية على خلاصات معروفة عالمياً بفوائدها في دعم النشاط، مقاومة الإرهاق وتعزيز حيوية الرجل بشكل مستدام."
      }
    ]
  },

  contact: {
    titleFr: "Contactez le Service Client",
    titleAr: "اتصل بنا",
    badgeFr: "À Votre Écoute",
    badgeAr: "فريقنا في خدمتكم",
    contentFr: [
      {
        heading: "Assistance Téléphonique & WhatsApp",
        text: "Notre équipe de conseillers est à votre disposition du Lundi au Samedi de 9h00 à 19h00 pour répondre à toutes vos questions sur nos produits et le suivi de vos commandes."
      },
      {
        heading: "Canaux de communication",
        text: "WhatsApp officiel : Disponible 6j/7 pour un échange direct et discret. Email : contact@rovanx.com pour toute demande administrative ou partenariat."
      }
    ],
    contentAr: [
      {
        heading: "خدمة الزبناء عبر الهاتف وواتساب",
        text: "فريق مستشارينا رهن إشارتكم من الإثنين إلى السبت من الساعة 9:00 صباحاً إلى 19:00 مساءً للإجابة على جميع تساؤلاتكم ومتابعة طلبياتكم."
      },
      {
        heading: "قنوات التواصل المباشرة",
        text: "واتساب الرسمي: متاح طيلة أيام الأسبوع للتواصل السريع والمباشر. البريد الإلكتروني: contact@rovanx.com لجميع الاستفسارات والشراكات."
      }
    ]
  },

  privacy: {
    titleFr: "Politique de confidentialité",
    titleAr: "سياسة الخصوصية",
    titleEn: "Privacy policy",
    badgeFr: "Loi 09-08 / CNDP",
    badgeAr: "القانون 09.08 / CNDP",
    badgeEn: "Law 09-08 / CNDP",
    contentFr: [
      { heading: "1. Responsable du traitement", text: `${E.companyName}, ${E.address}. Traitement déclaré à la CNDP sous le n° ${E.cndp}.` },
      { heading: "2. Données collectées", text: "Nom, numéro de téléphone, ville, adresse, produits commandés, et données de navigation (voir la politique Cookies)." },
      { heading: "3. Pourquoi nous les utilisons", text: "Traiter et livrer votre commande, vous appeler pour la confirmer, répondre à vos questions, et mesurer l'efficacité de nos publicités." },
      { heading: "4. Qui les reçoit", text: `Notre équipe ; notre logiciel de gestion des commandes ; notre partenaire logistique, qui confirme et livre les commandes ; le transporteur (${E.carrier}) ; Google (tableur de suivi des commandes) ; Meta et TikTok pour la mesure publicitaire (données chiffrées). Nous ne vendons jamais vos données.` },
      { heading: "5. Durée de conservation", text: `Vos données sont conservées ${E.dataRetention}, puis supprimées.` },
      { heading: "6. Vos droits", text: `Vous pouvez demander l'accès, la rectification ou la suppression de vos données, et vous opposer à leur usage publicitaire, en écrivant à ${E.email}. Vous pouvez aussi saisir la CNDP (www.cndp.ma).` }
    ],
    contentAr: [
      { heading: "1. المسؤول عن المعالجة", text: `${E.companyName}، ${E.address}. المعالجة مصرّح بها لدى اللجنة الوطنية لمراقبة حماية المعطيات ذات الطابع الشخصي (CNDP) تحت رقم ${E.cndp}.` },
      { heading: "2. المعطيات التي نجمعها", text: "الاسم، رقم الهاتف، المدينة، العنوان، المنتجات المطلوبة، ومعطيات التصفح (انظر سياسة الكوكيز)." },
      { heading: "3. لماذا نستعملها", text: "لمعالجة طلبك وتوصيله، والاتصال بك لتأكيده، والإجابة على أسئلتك، وقياس نتائج إعلاناتنا." },
      { heading: "4. من يتوصل بها", text: `فريقنا؛ برنامج تدبير الطلبات؛ شريكنا اللوجستي الذي يؤكد الطلبات ويوصلها؛ شركة التوصيل (${E.carrier})؛ غوغل (جدول متابعة الطلبات)؛ ميتا وتيك توك لقياس الإعلانات (معطيات مشفّرة). لا نبيع معطياتك أبداً.` },
      { heading: "5. مدة الاحتفاظ", text: `نحتفظ بمعطياتك ${E.dataRetention}، ثم نحذفها.` },
      { heading: "6. حقوقك", text: `يمكنك طلب الولوج إلى معطياتك أو تصحيحها أو حذفها، والاعتراض على استعمالها للإشهار، بالكتابة إلى ${E.email}. كما يمكنك اللجوء إلى CNDP (www.cndp.ma).` }
    ],
    contentEn: [
      { heading: "1. Data controller", text: `${E.companyName}, ${E.address}. Processing declared to the CNDP under no. ${E.cndp}.` },
      { heading: "2. Data we collect", text: "Name, phone number, city, address, products ordered, and browsing data (see the Cookies policy)." },
      { heading: "3. Why we use it", text: "To process and deliver your order, call you to confirm it, answer your questions, and measure how well our ads work." },
      { heading: "4. Who receives it", text: `Our team; our order management software; our logistics partner, which confirms and delivers orders; the courier (${E.carrier}); Google (order tracking sheet); Meta and TikTok for ad measurement (hashed data). We never sell your data.` },
      { heading: "5. Retention", text: `We keep your data ${E.dataRetention}, then delete it.` },
      { heading: "6. Your rights", text: `You can ask to access, correct or delete your data, or object to its use for advertising, by writing to ${E.email}. You can also contact the CNDP (www.cndp.ma).` }
    ]
  },
  terms: {
    titleFr: "Conditions générales de vente",
    titleAr: "الشروط العامة للبيع",
    titleEn: "Terms of sale",
    badgeFr: "Loi 31-08",
    badgeAr: "القانون 31.08",
    badgeEn: "Law 31-08",
    contentFr: [
      { heading: "1. Objet", text: `Ces conditions régissent les ventes conclues sur rovanx.com entre ${E.companyName} et tout client majeur résidant au Maroc. Passer commande vaut acceptation de ces conditions.` },
      { heading: "2. Produits", text: "Nos produits sont des compléments alimentaires et un produit cosmétique. Ce ne sont pas des médicaments et ils ne remplacent pas un avis médical. Les photos sont données à titre indicatif ; la composition qui fait foi est celle de l'étiquette." },
      { heading: "3. Prix", text: "Les prix sont indiqués en dirhams (MAD), toutes taxes comprises. Les frais de livraison éventuels sont indiqués avant la confirmation de la commande." },
      { heading: "4. Commande et confirmation", text: "La commande est enregistrée à l'envoi du formulaire, puis confirmée par téléphone ou WhatsApp. Si nous ne parvenons pas à vous joindre après 3 tentatives, la commande peut être annulée." },
      { heading: "5. Paiement", text: "Le paiement se fait en espèces à la livraison, au livreur, contre remise du colis." },
      { heading: "6. Livraison", text: "Voir la Politique de livraison. Vous pouvez vérifier l'état extérieur du colis avant de payer." },
      { heading: "7. Droit de rétractation", text: "Conformément à la loi n° 31-08, vous pouvez vous rétracter sans motif. Nous vous accordons 14 jours après réception. Voir la Politique de retours." },
      { heading: "8. Responsabilité", text: `Le client s'engage à lire les précautions d'emploi. ${E.companyName} n'est pas responsable d'un usage non conforme aux indications de l'étiquette.` },
      { heading: "9. Litiges", text: `Le droit marocain s'applique. Avant toute démarche, contactez notre service client à ${E.email}. À défaut d'accord amiable, les tribunaux de ${E.courts} sont compétents.` }
    ],
    contentAr: [
      { heading: "1. الموضوع", text: `تنظّم هذه الشروط عمليات البيع عبر rovanx.com بين ${E.companyName} وكل زبون راشد مقيم بالمغرب. تأكيد الطلب يعني قبول هذه الشروط.` },
      { heading: "2. المنتجات", text: "منتجاتنا مكملات غذائية ومنتج تجميلي، وليست أدوية ولا تعوّض استشارة الطبيب. الصور للتوضيح فقط، والتركيبة المعتمدة هي المكتوبة على العلبة." },
      { heading: "3. الأسعار", text: "الأسعار بالدرهم المغربي شاملة لجميع الرسوم. مصاريف التوصيل، إن وُجدت، تُذكر قبل تأكيد الطلب." },
      { heading: "4. الطلب والتأكيد", text: "يُسجَّل الطلب عند إرسال الاستمارة، ثم يُؤكَّد عبر الهاتف أو واتساب. إذا تعذّر الاتصال بك بعد 3 محاولات، يمكن إلغاء الطلب." },
      { heading: "5. الأداء", text: "الأداء نقداً عند الاستلام لموزع التوصيل." },
      { heading: "6. التوصيل", text: "انظر سياسة التوصيل. يمكنك التحقق من الحالة الخارجية للطرد قبل الأداء." },
      { heading: "7. حق التراجع", text: "طبقاً للقانون رقم 31.08، يمكنك التراجع دون تبرير. نمنحك 14 يوماً بعد الاستلام. انظر سياسة الإرجاع." },
      { heading: "8. المسؤولية", text: `يلتزم الزبون بقراءة احتياطات الاستعمال. لا تتحمل ${E.companyName} مسؤولية أي استعمال مخالف لما هو مكتوب على العلبة.` },
      { heading: "9. النزاعات", text: `يُطبَّق القانون المغربي. قبل أي إجراء، تواصل مع خدمة الزبناء على ${E.email}. وفي غياب حل ودي، تختص محاكم ${E.courts}.` }
    ],
    contentEn: [
      { heading: "1. Scope", text: `These terms govern sales on rovanx.com between ${E.companyName} and any adult customer living in Morocco. Placing an order means accepting them.` },
      { heading: "2. Products", text: "Our products are food supplements and a cosmetic. They are not medicines and do not replace medical advice. Photos are for illustration; the label is the reference for composition." },
      { heading: "3. Prices", text: "Prices are in Moroccan dirhams (MAD), all taxes included. Any delivery fee is shown before the order is confirmed." },
      { heading: "4. Order and confirmation", text: "Your order is recorded when you send the form, then confirmed by phone or WhatsApp. If we cannot reach you after 3 attempts, the order may be cancelled." },
      { heading: "5. Payment", text: "Cash on delivery, paid to the courier when the parcel is handed over." },
      { heading: "6. Delivery", text: "See the Delivery policy. You may check the outside of the parcel before paying." },
      { heading: "7. Right of withdrawal", text: "Under Law 31-08 you may withdraw without giving a reason. We give you 14 days after receipt. See the Returns policy." },
      { heading: "8. Liability", text: `Customers agree to read the precautions for use. ${E.companyName} is not liable for use that does not follow the label.` },
      { heading: "9. Disputes", text: `Moroccan law applies. Please contact customer service at ${E.email} first. Failing an amicable solution, the courts of ${E.courts} have jurisdiction.` }
    ]
  },
  cookies: {
    titleFr: "Politique cookies",
    titleAr: "سياسة ملفات تعريف الارتباط (الكوكيز)",
    titleEn: "Cookie policy",
    badgeFr: "Votre choix est respecté",
    badgeAr: "نحترم اختيارك",
    badgeEn: "Your choice is respected",
    contentFr: [
      { heading: "1. Cookies techniques", text: "Panier, langue, sécurité. Ils sont indispensables au fonctionnement du site et ne demandent pas de consentement." },
      { heading: "2. Mesure d'audience", text: "Google Analytics, pour comprendre comment le site est utilisé et l'améliorer." },
      { heading: "3. Publicité", text: "Meta Pixel et TikTok Pixel, pour mesurer l'efficacité de nos annonces." },
      { heading: "4. Votre consentement", text: "Les cookies de mesure d'audience et de publicité ne sont déposés qu'avec votre accord. Vous pouvez le retirer à tout moment en supprimant les cookies dans les réglages de votre navigateur." }
    ],
    contentAr: [
      { heading: "1. الكوكيز التقنية", text: "السلة واللغة والأمان. ضرورية لعمل الموقع ولا تحتاج إلى موافقتك." },
      { heading: "2. قياس الزيارات", text: "Google Analytics، لفهم طريقة استعمال الموقع وتحسينه." },
      { heading: "3. الإشهار", text: "Meta Pixel وTikTok Pixel، لقياس نتائج إعلاناتنا." },
      { heading: "4. موافقتك", text: "لا تُفعَّل كوكيز القياس والإشهار إلا بموافقتك. يمكنك سحبها في أي وقت بحذف الكوكيز من إعدادات المتصفح." }
    ],
    contentEn: [
      { heading: "1. Technical cookies", text: "Cart, language, security. They are essential for the site to work and need no consent." },
      { heading: "2. Analytics", text: "Google Analytics, to understand how the site is used and improve it." },
      { heading: "3. Advertising", text: "Meta Pixel and TikTok Pixel, to measure how well our ads work." },
      { heading: "4. Your consent", text: "Analytics and advertising cookies are only set with your consent. You can withdraw it at any time by clearing cookies in your browser settings." }
    ]
  },
  mentions: {
    titleFr: "Mentions légales",
    titleAr: "المعلومات القانونية",
    titleEn: "Legal notice",
    badgeFr: "Éditeur du site",
    badgeAr: "ناشر الموقع",
    badgeEn: "Site publisher",
    contentFr: [
      { heading: "Éditeur", text: `Le site rovanx.com est édité par ${E.companyName}, ${E.legalForm} au capital de ${E.capital} MAD, siège social : ${E.address}. RC : ${E.rc}. IF : ${E.taxId}. ICE : ${E.ice}. Patente : ${E.patente}.` },
      { heading: "Directeur de la publication", text: E.publicationDirector },
      { heading: "Contact", text: `${E.email} · WhatsApp : ${E.whatsapp}` },
      { heading: "Hébergement", text: E.host },
      { heading: "Données personnelles", text: `Traitement déclaré à la CNDP sous le n° ${E.cndp}. Voir la Politique de confidentialité.` }
    ],
    contentAr: [
      { heading: "الناشر", text: `يُنشر موقع rovanx.com من طرف ${E.companyName}، ${E.legalForm} برأسمال ${E.capital} درهم، المقر الاجتماعي: ${E.address}. السجل التجاري: ${E.rc}. التعريف الضريبي: ${E.taxId}. التعريف الموحد للمقاولة (ICE): ${E.ice}. الضريبة المهنية: ${E.patente}.` },
      { heading: "مدير النشر", text: E.publicationDirector },
      { heading: "التواصل", text: `${E.email} · واتساب: ${E.whatsapp}` },
      { heading: "الاستضافة", text: E.host },
      { heading: "المعطيات الشخصية", text: `المعالجة مصرّح بها لدى CNDP تحت رقم ${E.cndp}. انظر سياسة الخصوصية.` }
    ],
    contentEn: [
      { heading: "Publisher", text: `rovanx.com is published by ${E.companyName}, a ${E.legalForm} with share capital of ${E.capital} MAD, registered office: ${E.address}. Trade register: ${E.rc}. Tax ID: ${E.taxId}. ICE: ${E.ice}. Business tax: ${E.patente}.` },
      { heading: "Publication director", text: E.publicationDirector },
      { heading: "Contact", text: `${E.email} · WhatsApp: ${E.whatsapp}` },
      { heading: "Hosting", text: E.host },
      { heading: "Personal data", text: `Processing declared to the CNDP under no. ${E.cndp}. See the Privacy policy.` }
    ]
  }
};
