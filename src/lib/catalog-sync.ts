import { prisma } from "@/lib/db";
import { ProductRole, StockStatus } from "@prisma/client";
import { PRODUCT_DETAILS } from "@/lib/product-details";

let syncExecuted = false;

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const CATEGORIES = [
  "Vitality",
  "Men's Wellness",
  "Prostate",
  "Energy",
  "Supplements"
];

type SeedProduct = {
  name: string;
  slug: string;
  sku: string;
  role: ProductRole;
  categorySlug: string;
  regularPrice: number;
  salePrice: number | null;
  hero: boolean;
  featured: boolean;
  active: boolean;
};

const CATALOG_PRODUCTS: SeedProduct[] = [
  {
    name: "Vitality Ultra",
    slug: "rovanx-vitality-60",
    sku: "ROV-VIT-60",
    role: ProductRole.MAIN_HERO,
    categorySlug: "vitality",
    regularPrice: 299,
    salePrice: null,
    hero: true,
    featured: true,
    active: true
  },
  {
    name: "Vitality Boost",
    slug: "rovanx-vitality-30",
    sku: "ROV-VIT-30",
    role: ProductRole.ENTRY,
    categorySlug: "vitality",
    regularPrice: 249,
    salePrice: null,
    hero: false,
    featured: true,
    active: true
  },
  {
    name: "Prosta Guard",
    slug: "rovanx-prostate",
    sku: "ROV-PRO-01",
    role: ProductRole.HERO,
    categorySlug: "prostate",
    regularPrice: 299,
    salePrice: null,
    hero: false,
    featured: true,
    active: true
  },
  {
    name: "Royal Force",
    slug: "rovanx-maca-max",
    sku: "ROV-MAC-01",
    role: ProductRole.HERO,
    categorySlug: "energy",
    regularPrice: 299,
    salePrice: null,
    hero: false,
    featured: true,
    active: true
  },
  {
    name: "Testo Drive",
    slug: "rovanx-ginseng",
    sku: "ROV-GIN-01",
    role: ProductRole.UPSELL,
    categorySlug: "energy",
    regularPrice: 249,
    salePrice: null,
    hero: false,
    featured: true,
    active: true
  },
  {
    name: "Control Flow",
    slug: "rovanx-control-oil",
    sku: "ROV-OIL-01",
    role: ProductRole.HERO,
    categorySlug: "men-s-wellness",
    regularPrice: 249,
    salePrice: 199,
    hero: false,
    featured: true,
    active: true
  },
  {
    name: "Vital Protein",
    slug: "rovanx-vital-protein",
    sku: "ROV-PROT-01",
    role: ProductRole.HERO,
    categorySlug: "supplements",
    regularPrice: 399,
    salePrice: 299,
    hero: false,
    featured: true,
    active: true
  }
];

export async function ensureCatalogSynced(force = false) {
  if (syncExecuted && !force) {
    return;
  }

  try {
    // 1. Ensure all categories exist
    for (const name of CATEGORIES) {
      const slug = slugify(name);
      await prisma.category.upsert({
        where: { slug },
        update: { active: true },
        create: { name, slug, description: `${name} products`, active: true }
      });
    }

    // Deactivate unused categories without products
    await prisma.category.updateMany({
      where: { slug: { in: ["balance", "sleep"] } },
      data: { active: false }
    }).catch(() => {});

    const categories = await prisma.category.findMany();
    const categoryBySlug = Object.fromEntries(categories.map((c) => [c.slug, c]));

    // 2. Upsert each product
    for (const item of CATALOG_PRODUCTS) {
      const detail = PRODUCT_DETAILS[item.slug];
      const category = categoryBySlug[item.categorySlug];
      if (!category) continue;

      const shortDesc = detail?.shortDescription || "Support quotidien pour la vitalite et le bien-etre masculin.";
      const longDesc = detail ? `${detail.tagline}\n\n${detail.shortDescription}` : "Produit premium ROVANX.";
      const benefits = detail?.benefits || ["Vitalite", "Bien-etre masculin", "Performance"];
      const ingredients = detail?.ingredients || null;
      const usage = detail?.usageInstructions || null;
      const warnings = detail?.warnings || null;
      const reg = detail?.regulatoryInformation || null;

      await prisma.product.upsert({
        where: { slug: item.slug },
        update: {
          name: item.name,
          sku: item.sku,
          role: item.role,
          categoryId: category.id,
          regularPrice: item.regularPrice,
          salePrice: item.salePrice,
          hero: item.hero,
          featured: item.featured,
          active: item.active,
          stockStatus: StockStatus.IN_STOCK,
          shortDescription: shortDesc,
          longDescription: longDesc,
          benefits,
          ingredients,
          usageInstructions: usage,
          warnings,
          regulatoryInformation: reg,
          seoTitle: `${item.name} | ROVANX`,
          seoDescription: `${item.name} - ${shortDesc}`
        },
        create: {
          name: item.name,
          slug: item.slug,
          sku: item.sku,
          role: item.role,
          categoryId: category.id,
          regularPrice: item.regularPrice,
          salePrice: item.salePrice,
          hero: item.hero,
          featured: item.featured,
          active: item.active,
          stockStatus: StockStatus.IN_STOCK,
          shortDescription: shortDesc,
          longDescription: longDesc,
          benefits,
          ingredients,
          usageInstructions: usage,
          warnings,
          regulatoryInformation: reg,
          seoTitle: `${item.name} | ROVANX`,
          seoDescription: `${item.name} - ${shortDesc}`
        }
      });
    }

    // 3. Ensure official bundles exist and are active
    const allProducts = await prisma.product.findMany();
    const productBySlug = Object.fromEntries(allProducts.map((p) => [p.slug, p]));

    const BUNDLES = [
      {
        name: "Pack Puissance & Contrôle",
        slug: "rovanx-pack-puissance",
        items: ["rovanx-vitality-60", "rovanx-control-oil"],
        bundlePrice: 449,
        regularCombinedPrice: 548,
        description: "الباك الكامل: كبسولات Vitality Ultra (ماكا + جينسنغ أحمر) للطاقة والحيوية + زيت التدليك Control Flow للعناية والراحة."
      },
      {
        name: "Men Pack",
        slug: "rovanx-men-pack",
        items: ["rovanx-vitality-60", "rovanx-maca-max"],
        bundlePrice: 469,
        regularCombinedPrice: 598,
        description: "الثنائي: Vitality Ultra (ماكا + جينسنغ أحمر) + Royal Force (تونغكات علي + جينسنغ) لدعم الطاقة والحيوية."
      },
      {
        name: "Men Plus Pack",
        slug: "rovanx-men-plus-pack",
        items: ["rovanx-vitality-60", "rovanx-maca-max", "rovanx-ginseng"],
        bundlePrice: 629,
        regularCombinedPrice: 827,
        description: "الباك الملكي 3 في 1: الماكا، التونغكات علي والجينسنغ لدعم الطاقة والحيوية والتركيز طول النهار."
      },
      {
        name: "Pack Santé Prostate & Énergie",
        slug: "rovanx-prostate-energie-pack",
        items: ["rovanx-prostate", "rovanx-ginseng"],
        bundlePrice: 469,
        regularCombinedPrice: 548,
        description: "Prosta Guard (شراب 125 مل) لدعم صحة البروستاتا وراحة المسالك البولية + Testo Drive (جينسنغ + روديولا) للطاقة طول النهار."
      }
    ];

    for (const b of BUNDLES) {
      const bundle = await prisma.bundle.upsert({
        where: { slug: b.slug },
        update: {
          name: b.name,
          seoTitle: `${b.name} | ROVANX`,
          bundlePrice: b.bundlePrice,
          regularCombinedPrice: b.regularCombinedPrice,
          description: b.description,
          active: true
        },
        create: {
          name: b.name,
          slug: b.slug,
          description: b.description,
          bundlePrice: b.bundlePrice,
          regularCombinedPrice: b.regularCombinedPrice,
          active: true,
          seoTitle: `${b.name} | ROVANX`,
          seoDescription: "Pack avantage ROVANX avec livraison gratuite et discrète."
        }
      });

      for (const pSlug of b.items) {
        const prod = productBySlug[pSlug];
        if (prod) {
          await prisma.bundleItem.upsert({
            where: { bundleId_productId: { bundleId: bundle.id, productId: prod.id } },
            update: {},
            create: { bundleId: bundle.id, productId: prod.id, quantity: 1 }
          });
        }
      }
    }

    // 4. Ensure active upsell rules exist for all 7 official products and disable legacy inactive ones
    const activeSlugs = CATALOG_PRODUCTS.map((p) => p.slug);
    const activeIds = activeSlugs.map((s) => productBySlug[s]?.id).filter(Boolean) as string[];
    await prisma.upsellRule.updateMany({
      where: {
        OR: [
          { sourceProductId: { notIn: activeIds } },
          { offeredProductId: { notIn: activeIds } }
        ]
      },
      data: { enabled: false }
    });

    const UPSELL_RULES = [
      {
        sourceSlug: "rovanx-vitality-60",
        offeredSlug: "rovanx-control-oil",
        upsellPrice: 149,
        priority: 20,
        headline: "عرض VIP حصري: أضف زيت التدليك Control Flow بـ 149 درهم فقط (عوض 249 درهم)",
        description: "كمّل الروتين ديالك بزيت التدليك Control Flow: زيوت نباتية للعناية وإحساس بالدفء، فنفس الطرد السري."
      },
      {
        sourceSlug: "rovanx-vitality-60",
        offeredSlug: "rovanx-maca-max",
        upsellPrice: 179,
        priority: 10,
        headline: "عرض VIP حصري: أضف Royal Force بـ 179 درهم فقط (عوض 299 درهم)",
        description: "زيد Royal Force: 400 ملغ تونغكات علي و200 ملغ جينسنغ فالجرعة، نبتة الرجال التقليدية فآسيا."
      },
      {
        sourceSlug: "rovanx-control-oil",
        offeredSlug: "rovanx-vitality-60",
        upsellPrice: 199,
        priority: 20,
        headline: "عرض VIP حصري: أضف كبسولات Vitality Ultra (60 كبسولة) بـ 199 درهم فقط (عوض 299 درهم)",
        description: "زيد Vitality Ultra (ماكا + جينسنغ أحمر + فيتامينات B) لدعم الطاقة والحيوية، فنفس الطرد السري."
      },
      {
        sourceSlug: "rovanx-prostate",
        offeredSlug: "rovanx-ginseng",
        upsellPrice: 169,
        priority: 20,
        headline: "عرض VIP حصري: أضف Testo Drive بـ 169 درهم فقط (عوض 249 درهم)",
        description: "زيد Testo Drive: جينسنغ أحمر كوري، جينسنغ سيبيري وروديولا، للطاقة والتركيز ومقاومة العيا."
      },
      {
        sourceSlug: "rovanx-maca-max",
        offeredSlug: "rovanx-control-oil",
        upsellPrice: 149,
        priority: 20,
        headline: "عرض VIP حصري: أضف زيت التدليك Control Flow بـ 149 درهم فقط (عوض 249 درهم)",
        description: "كمّل الروتين ديالك بزيت التدليك Control Flow: زيوت نباتية للعناية وإحساس بالدفء، فنفس الطرد السري."
      },
      {
        sourceSlug: "rovanx-ginseng",
        offeredSlug: "rovanx-vitality-60",
        upsellPrice: 199,
        priority: 20,
        headline: "عرض VIP حصري: أضف كبسولات Vitality Ultra بـ 199 درهم فقط (عوض 299 درهم)",
        description: "زيد Vitality Ultra (ماكا + جينسنغ أحمر + فيتامينات B) لدعم الطاقة والحيوية، بتخفيض 100 درهم."
      },
      {
        sourceSlug: "rovanx-vitality-30",
        offeredSlug: "rovanx-control-oil",
        upsellPrice: 149,
        priority: 20,
        headline: "عرض VIP حصري: أضف زيت التدليك Control Flow بـ 149 درهم فقط (عوض 249 درهم)",
        description: "زيد زيت التدليك Control Flow لطردك: زيوت نباتية للعناية وإحساس بالدفء."
      },
      {
        sourceSlug: "rovanx-vital-protein",
        offeredSlug: "rovanx-vitality-60",
        upsellPrice: 199,
        priority: 20,
        headline: "عرض VIP حصري: أضف كبسولات Vitality Ultra بـ 199 درهم فقط (عوض 299 درهم)",
        description: "زيد Vitality Ultra (60 كبسولة ماكا وجينسنغ أحمر) مع Vital Protein، بتخفيض 100 درهم."
      }
    ];

    for (const r of UPSELL_RULES) {
      const source = productBySlug[r.sourceSlug];
      const offered = productBySlug[r.offeredSlug];
      if (!source || !offered) continue;

      const existingRule = await prisma.upsellRule.findFirst({
        where: { sourceProductId: source.id, offeredProductId: offered.id }
      });

      if (existingRule) {
        await prisma.upsellRule.update({
          where: { id: existingRule.id },
          data: {
            enabled: true,
            upsellPrice: r.upsellPrice,
            priority: r.priority,
            headline: r.headline,
            description: r.description
          }
        });
      } else {
        await prisma.upsellRule.create({
          data: {
            sourceProductId: source.id,
            offeredProductId: offered.id,
            enabled: true,
            upsellPrice: r.upsellPrice,
            priority: r.priority,
            headline: r.headline,
            description: r.description
          }
        });
      }
    }

    syncExecuted = true;
  } catch (error) {
    console.error("Failed to ensure catalog synced:", error);
  }
}
