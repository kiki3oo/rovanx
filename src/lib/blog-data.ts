export type BlogPost = {
  id: string;
  slug: string;
  titleFr: string;
  titleAr: string;
  excerptFr: string;
  excerptAr: string;
  categoryFr: string;
  categoryAr: string;
  author: string;
  readTime: string;
  publishedAt: string;
  coverImage?: string;
  contentFr: Array<{ heading?: string; paragraph: string; bulletPoints?: string[] }>;
  contentAr: Array<{ heading?: string; paragraph: string; bulletPoints?: string[] }>;
  recommendedProductSlug?: string;
  seoKeywords?: string[];
};

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "post-prostate-health",
    slug: "sante-prostate-conseils-nutrition-bien-etre-homme",
    titleFr: "Prostate après 40 ans : les bons réflexes au quotidien",
    titleAr: "البروستاتا بعد الأربعين: العادات الصحيحة كل نهار",
    excerptFr: "Ce qui change avec l'âge, les signes qui doivent vous amener chez le médecin, et les habitudes simples qui aident au confort urinaire.",
    excerptAr: "شنو كيتبدل مع العمر، العلامات اللي خاصها تمشي بيك عند الطبيب، والعادات البسيطة اللي كتعاون على راحة المسالك البولية.",
    categoryFr: "Santé Prostate",
    categoryAr: "صحة البروستاتا",
    author: "Équipe ROVANX",
    readTime: "4 min",
    publishedAt: "2026-12-18",
    recommendedProductSlug: "rovanx-prostate",
    seoKeywords: ["صحة البروستاتا", "البروستاتا بعد الأربعين", "راحة المسالك البولية", "Prosta Guard", "saw palmetto المغرب"],
    contentFr: [
      { heading: "1. Ce qui change avec l'âge", paragraph: "La prostate entoure le canal urinaire sous la vessie. Avec l'âge, elle grossit souvent un peu chez beaucoup d'hommes, ce qui peut gêner l'écoulement de l'urine et faire lever la nuit." },
      { heading: "2. Quand voir un médecin, sans attendre", paragraph: "Consultez si vous avez du sang dans les urines, des brûlures, de la fièvre, une douleur, une forte difficulté à uriner, ou si vous vous levez souvent la nuit. Après 40-45 ans, un contrôle régulier de la prostate est recommandé, même sans symptôme. Un complément alimentaire ne remplace jamais cet examen." },
      { heading: "3. Les habitudes qui aident", paragraph: "Quelques gestes simples pour le confort urinaire :", bulletPoints: ["Boire régulièrement dans la journée, moins le soir.", "Limiter café, thé fort et alcool, surtout en fin de journée.", "Bouger : marche, sport, et éviter de rester assis des heures.", "Ne pas se retenir trop longtemps d'uriner."] },
      { heading: "4. Les plantes traditionnelles de la prostate", paragraph: "Le saw palmetto, le pygeum africanum et les graines de courge sont des plantes utilisées traditionnellement pour le confort urinaire de l'homme. Prosta Guard les réunit dans un sirop (125 ml) avec zinc, sélénium et vitamine B6, à raison de 10 ml deux fois par jour. Il ne se prend pas avec un médicament pour la prostate sans avis médical." }
    ],
    contentAr: [
      { heading: "1. شنو كيتبدل مع العمر", paragraph: "البروستاتا غدة دايرة بمجرى البول تحت المثانة. مع العمر، عند بزاف ديال الرجال كتكبر شوية، وهادشي يقدر يصعّب خروج البول ويفيّقك فالليل." },
      { heading: "2. فوقاش خاصك تمشي عند الطبيب بلا تعطال", paragraph: "إلا كان دم فالبول، حريق، سخانة، وجع، صعوبة كبيرة فالبول، ولا كتفيق بزاف فالليل، شوف الطبيب. ومن بعد 40-45 سنة، فحص البروستاتا بانتظام مهم حتى بلا أعراض. المكمل الغذائي عمرو ما كيعوض هاد الفحص." },
      { heading: "3. العادات اللي كتعاون", paragraph: "شي حوايج بسيطة لراحة المسالك البولية:", bulletPoints: ["شرب الما على طول النهار، وقلّل فالليل.", "نقّص من القهوة والأتاي القوي، خصوصاً فالعشية.", "تحرك: المشي والرياضة، وما تبقاش جالس ساعات.", "ما تحبسش البول مدة طويلة."] },
      { heading: "4. النباتات التقليدية ديال البروستاتا", paragraph: "البلميط المنشاري (Saw Palmetto)، البيجيوم الإفريقي وبذور اليقطين نباتات كتستعمل تقليدياً لراحة المسالك البولية عند الرجال. Prosta Guard كيجمعهم فشراب (125 مل) مع الزنك والسيلينيوم وفيتامين B6: 10 مل مرتين فالنهار. ما كيتاخدش مع دوا البروستاتا بلا رأي الطبيب." }
    ]
  },
  {
    id: "post-traditional-plants",
    slug: "maca-ginseng-tongkat-ali-plantes-traditionnelles-homme",
    titleFr: "Maca, ginseng, tongkat ali : ce que sont vraiment ces plantes",
    titleAr: "الماكا، الجينسنغ والتونغكات علي: شنو هوما هاد النباتات بصح؟",
    excerptFr: "D'où viennent ces plantes, comment elles sont utilisées traditionnellement, et ce qu'il faut savoir avant d'en prendre.",
    excerptAr: "منين جات هاد النباتات، كيفاش كتستعمل تقليدياً، وشنو خاصك تعرف قبل ما تاخدها.",
    categoryFr: "Plantes & Nutrition",
    categoryAr: "النباتات والتغذية",
    author: "Équipe ROVANX",
    readTime: "5 min",
    publishedAt: "2026-12-18",
    recommendedProductSlug: "rovanx-vitality-60",
    seoKeywords: ["الماكا المغرب", "الجينسنغ الأحمر", "التونغكات علي", "مكملات غذائية للرجال", "نباتات الطاقة"],
    contentFr: [
      { heading: "1. La maca", paragraph: "Racine cultivée dans les Andes du Pérou, consommée là-bas comme aliment depuis des siècles. Elle est utilisée traditionnellement pour l'énergie et la vitalité. On la trouve dans Vitality Ultra (200 mg par gélule) et Vitality Boost." },
      { heading: "2. Le ginseng", paragraph: "Le ginseng rouge coréen (Panax ginseng) est l'une des plantes les plus connues de la tradition asiatique contre la fatigue. Le ginseng de Sibérie est une plante différente, utilisée pour aider le corps à s'adapter à l'effort. Testo Drive associe les deux avec la rhodiola." },
      { heading: "3. Le tongkat ali", paragraph: "Racine d'un arbre de Malaisie et d'Indonésie (Eurycoma longifolia), utilisée depuis des siècles par les hommes de la région pour l'énergie, la vitalité et le désir. Royal Force en apporte 400 mg par dose journalière." },
      { heading: "4. Ce qu'il faut savoir avant d'en prendre", paragraph: "Ce sont des compléments alimentaires, pas des médicaments : les effets varient d'une personne à l'autre et demandent de la régularité. Respectez la dose de l'étiquette.", bulletPoints: ["Demandez l'avis d'un médecin si vous prenez un traitement (cœur, tension, diabète, anticoagulant).", "Évitez-les en cas de grossesse, d'allaitement et avant 18 ans.", "Un trouble persistant (fatigue, désir, érection, sommeil) mérite une consultation : il peut avoir une cause médicale à soigner."] }
    ],
    contentAr: [
      { heading: "1. الماكا", paragraph: "جذر كيتزرع فجبال الأنديز فالبيرو، كياكلوه تما من قرون. كيستعمل تقليدياً للطاقة والحيوية. كاين فـ Vitality Ultra (200 ملغ فالكبسولة) وفـ Vitality Boost." },
      { heading: "2. الجينسنغ", paragraph: "الجينسنغ الأحمر الكوري (Panax ginseng) من أشهر النباتات فالطب التقليدي الآسيوي ضد العيا. الجينسنغ السيبيري نبتة أخرى، كتستعمل باش الجسم يتأقلم مع المجهود. Testo Drive كيجمع الجوج مع الروديولا." },
      { heading: "3. التونغكات علي", paragraph: "جذر شجرة من ماليزيا وإندونيسيا (Eurycoma longifolia)، كيستعملوه الرجال تما من قرون للطاقة والحيوية والرغبة. Royal Force فيه 400 ملغ فالجرعة اليومية." },
      { heading: "4. شنو خاصك تعرف قبل ما تاخدهم", paragraph: "هادو مكملات غذائية، ماشي أدوية: النتيجة كتختلف من واحد لآخر وكتحتاج الانتظام. احترم الجرعة المكتوبة على العبوة.", bulletPoints: ["شاور الطبيب إلا كتاخد دواء (القلب، الضغط، السكر، مميعات الدم).", "ما تاخدهمش فالحمل والرضاعة وقبل 18 سنة.", "إلا كان عندك مشكل كيدوم (عيا، رغبة، انتصاب، نعاس) شوف الطبيب: يقدر يكون عندو سبب صحي خاصو العلاج."] }
    ]
  },
  {
    id: "post-buying-guide-cod",
    slug: "guide-achat-livraison-discrete-paiement-cod-maroc",
    titleFr: "Guide d'Achat ROVANX au Maroc : 100% Discret, Vérification du Colis & Paiement COD",
    titleAr: "دليل الشراء والتوصيل السري من ROVANX المغرب: كل ما يجب معرفته حول الخصوصية وفحص الطرد قبل الدفع",
    excerptFr: "Tout ce que vous devez savoir avant de commander : emballage 100% neutre sans mention du produit, appel de confirmation courtois et droit d'ouvrir le colis avant de payer le livreur.",
    excerptAr: "دليلك الشامل لطلب مكملات ROVANX بالمغرب بكل أمان: سرية الطرد المحكمة، تفاصيل مكالمة التأكيد السريعة، وحقك الكامل في فحص ومعاينة الكرتونة قبل دفع ثمن الطلب للموزع.",
    categoryFr: "Guide Achat & Discrétion",
    categoryAr: "أمان وسرية الشراء",
    author: "Service Client ROVANX",
    readTime: "4 min",
    publishedAt: "2026-10-08",
    recommendedProductSlug: "rovanx-pack-puissance",
    seoKeywords: [
      "توصيل مكملات غذائية في المغرب",
      "طرد سري بدون احراج بالمغرب",
      "فحص الطرد قبل الدفع ROVANX",
      "الدفع عند الاستلام كود المغرب",
      "شراء مكملات ROVANX المغرب"
    ],
    contentFr: [
      {
        heading: "1. La discrétion absolue : Notre engagement n°1",
        paragraph: "Nous comprenons parfaitement la sensibilité de votre démarche. Votre commande est soigneusement préparée dans un emballage carton neutre, opaque et scellé. Aucune inscription, aucun logo et aucune mention relative au contenu intime n'apparaît à l'extérieur. Ni le livreur ni vos proches ne peuvent deviner ce que contient le colis."
      },
      {
        heading: "2. Le déroulement de l'appel de confirmation",
        paragraph: "Après avoir rempli le formulaire de commande, vous recevez un appel discret de notre équipe sous quelques heures. Cet appel rapide (moins d'une minute) sert uniquement à valider votre adresse exacte et convenir du créneau de livraison qui vous convient, sans poser la moindre question indiscrète."
      },
      {
        heading: "3. Vérifier le colis avant de payer",
        paragraph: "Chez ROVANX, vous bénéficiez de la garantie 'Vérifiez avant de payer' : lorsque le livreur arrive à votre domicile ou à votre travail, vous êtes totalement autorisé à inspecter le colis et vérifier la présence de vos produits d'origine avant de lui remettre le règlement en espèces."
      },
      {
        heading: "4. Livraison partout au Maroc",
        paragraph: "Nos transporteurs partenaires desservent l'ensemble des villes et localités du Maroc sans exception. Le livreur vous appelle 30 à 45 minutes avant son passage pour s'assurer de votre présence."
      },
      {
        heading: "5. Accompagnement WhatsApp confidentiel",
        paragraph: "Des questions sur la posologie ou l'utilisation de votre cure ? Notre service conseil est à votre disposition en toute confidentialité sur WhatsApp 7j/7."
      }
    ],
    contentAr: [
      {
        heading: "1. السرية التامة والخصوصية المطلقة: التزامنا الأول",
        paragraph: "نحن نضع خصوصيتك فوق كل اعتبار. طلبك يتم توضيبه في كرتونة محايدة بنية أو بيضاء بدون أي صور، أسماء منتجات أو إشارات محرجة. الطرد مقفل بإحكام ولا يمكن للموزع أو أفراد العائلة أو الجيران معرفة ما بداخله إطلاقاً."
      },
      {
        heading: "2. كيف تتم مكالمة تأكيد الطلب؟",
        paragraph: "بمجرد تسجيل طلبك عبر الموقع، يتصل بك أحد مسؤولي خدمة العملاء بلباقة تامة. المكالمة تستغرق أقل من دقيقة وهدفها فقط التأكد من مدينتك وتحديد وقت التسليم المناسب لك، دون أي إحراج أو أسئلة غير مريحة."
      },
      {
        heading: "3. حقك الكامل في فحص ومعاينة الطرد قبل أداء أي درهم",
        paragraph: "مع ROVANX، أنت في أمان تام بفضل ميزة 'افحص طردك أولاً': عند وصول الموزع، يمكنك فتح الكرتونة الخارجية والتأكد من مطابقة العلب وسلامة المنتجات، وبعد ذلك تقوم بتسليم المبلغ نقداً (الدفع عند الاستلام 100%)."
      },
      {
        heading: "4. توصيل لجميع مدن المغرب",
        paragraph: "نحن نشحن لجميع مدن وقرى المملكة المغربية بدون استثناء (الدار البيضاء، الرباط، مراكش، طنجة، فاس، مكناس، أكادير، وجدة، العيون...). والموزع يتصل بك مسبقاً قبل وصوله بنصف ساعة لتنسيق المكان الذي يناسبك (المنزل أو مقر العمل)."
      },
      {
        heading: "5. متابعة واستشارة خاصة عبر واتساب",
        paragraph: "فريقنا متواجد رهن إشارتك على تطبيق واتساب للإجابة على كل استفساراتك حول طريقة الاستعمال والجرعات المناسبة، وبسرية تامة 7 أيام في الأسبوع."
      }
    ]
  },
  {
    id: "post-vitality-habits",
    slug: "5-habitudes-vitalite-masculine-energie-naturelle",
    titleFr: "Vitalité Masculine : 5 Habitudes Quotidiennes pour Booster Votre Énergie Naturellement",
    titleAr: "حيوية وطاقة الرجل: 5 عادات يومية لزيادة النشاط والتغلب على الإرهاق",
    excerptFr: "Découvrez les 5 habitudes simples et simples pour surmonter les baisses d'énergie, soutenir l'endurance et retrouver votre pleine vitalité au quotidien.",
    excerptAr: "اكتشف 5 عادات يومية بسيطة لمقاومة التعب والإرهاق، تعزيز النشاط البدني والذهني، والحفاظ على أقصى درجات الحيوية طوال اليوم مع كورس Vitality Ultra.",
    categoryFr: "Vitalité & Énergie",
    categoryAr: "الحيوية والنشاط",
    author: "Équipe ROVANX",
    readTime: "4 min",
    publishedAt: "2026-09-20",
    recommendedProductSlug: "rovanx-vitality-60",
    seoKeywords: [
      "علاج الخمول والتعب عند الرجال",
      "زيادة طاقة الرجل طبيعيا",
      "مكملات النشاط اليومي بالمغرب",
      "Vitality Ultra ROVANX"
    ],
    contentFr: [
      {
        heading: "1. Prioriser une hydratation matinale ciblée",
        paragraph: "Après 7 à 8 heures de sommeil, l'organisme est naturellement déshydraté. Boire un grand verre d'eau dès le réveil active le métabolisme, facilite l'élimination des toxines et prépare votre système digestif."
      },
      {
        heading: "2. Consommer des micronutriments clés (Zinc & Magnésium)",
        paragraph: "Le zinc et le magnésium sont indispensables au métabolisme énergétique et à l'équilibre hormonal de l'homme. Une carence se traduit rapidement par une fatigue musculaire, une baisse de moral et un manque de ressort."
      },
      {
        heading: "3. Tirer parti des plantes adaptogènes (Maca & Ginseng)",
        paragraph: "Les adaptogènes comme la Maca péruvienne et le Panax Ginseng soutiennent l'endurance, l'équilibre physique et la résistance au stress sans accoutumance."
      },
      {
        heading: "4. Pratiquer une activité physique courte mais intense",
        paragraph: "25 à 30 minutes d'entraînement fonctionnel 3 à 4 fois par semaine suffisent à relancer la circulation sanguine et la production d'énergie cellulaire."
      },
      {
        heading: "5. Structurer un sommeil réparateur et commander votre cure",
        paragraph: "C'est durant le sommeil profond que votre organisme régule ses fonctions hormonales. Complétez vos habitudes avec une cure Vitality Ultra livrée discrètement chez vous partout au Maroc."
      }
    ],
    contentAr: [
      {
        heading: "1. ترطيب الجسم فور الاستيقاظ",
        paragraph: "بعد 7 إلى 8 ساعات من النوم، يكون الجسم في حالة جفاف طبيعية. شرب كوبين من الماء فور الاستيقاظ ينشط الدورة الدموية، يحفز الجهاز الهضمي، ويعيد تشغيل خلايا الدماغ لبداية يوم نشيطة."
      },
      {
        heading: "2. الاهتمام بالمعادن الأساسية (الزنك والمغنيسيوم)",
        paragraph: "يعد الزنك والمغنيسيوم من أهم المعادن الحيوية لصحة وتوازن هرمونات الرجل. نقصهما يظهر مباشرة على شكل إرهاق مستمر وضعف في التركيز والعضلات."
      },
      {
        heading: "3. الاستفادة من النباتات المكيفة (الماكا والجينسنغ)",
        paragraph: "النباتات المكيفة تساعد الجسم على مقاومة الضغط والإجهاد البدني والذهني ، والماكا والجينسنغ الأحمر كاينين فـ Vitality Ultra. هي مكملات غذائية، والنتيجة كتختلف من واحد لآخر."
      },
      {
        heading: "4. ممارسة نشاط بدني منتظم",
        paragraph: "20 إلى 30 دقيقة من المشي السريع أو التمارين السويدية 3 مرات أسبوعياً كافية لتحفيز تدفق الدم وتنشيط إنتاج الطاقة داخل الخلايا."
      },
      {
        heading: "5. الحفاظ على نوم عميق واختيار المكمل المناسب",
        paragraph: "خلال ساعات النوم العميق يقوم الجسم بإعادة بناء الأنسجة وضبط المستويات الهرمونية. عزز طاقتك بكورس Vitality Ultra مع شحن مجاني ودفع عند الاستلام."
      }
    ]
  }

];
