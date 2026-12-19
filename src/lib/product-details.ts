import { PRODUCT_TRANSLATIONS } from "@/lib/store-translations";

export type ProductDetailInfo = {
  name: string;
  badge: string;
  tagline: string;
  shortDescription: string;
  benefits: string[];
  ingredients: string;
  usageInstructions: string;
  warnings: string;
  regulatoryInformation: string;
};

// Server-side fallback copy (Arabic). The localized copy shown to visitors lives in
// src/lib/store-translations.ts; this file only reads from it so the two can never drift apart.
const FALLBACK_LOCALE = "ar" as const;

export const PRODUCT_DETAILS: Record<string, ProductDetailInfo> = Object.fromEntries(
  Object.entries(PRODUCT_TRANSLATIONS).map(([slug, t]) => [
    slug,
    {
      name: t.name[FALLBACK_LOCALE],
      badge: t.badge[FALLBACK_LOCALE],
      tagline: t.tagline[FALLBACK_LOCALE],
      shortDescription: t.shortDescription[FALLBACK_LOCALE],
      benefits: t.benefits[FALLBACK_LOCALE],
      ingredients: t.ingredients[FALLBACK_LOCALE],
      usageInstructions: t.usageInstructions[FALLBACK_LOCALE],
      warnings: t.warnings[FALLBACK_LOCALE],
      regulatoryInformation: t.regulatoryInformation[FALLBACK_LOCALE]
    }
  ])
);

export function getProductDetail(slug: string): ProductDetailInfo | null {
  return PRODUCT_DETAILS[slug] || null;
}
