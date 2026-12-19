export type CustomerReview = {
  id: string;
  authorName: string;
  city: string;
  productSlug: string;
  productName: string;
  productNameAr?: string;
  rating: number;
  date: string;
  title: string;
  titleAr?: string;
  comment: string;
  commentAr?: string;
  verifiedBuyer: boolean;
  highlight?: string;
};

// The store has not launched yet, so it has no real customer reviews. The previous sample reviews
// (with "verified buyer" badges, size/delay claims and invented totals) were removed on 2026-12-18:
// publishing invented reviews is a misleading practice under Law 31-08 and breaks Meta/TikTok ad policies.
// Add only genuine reviews from real orders here. The review sections stay hidden while this list is empty.
export const REVIEWS_DATA: CustomerReview[] = [];

// Computed from REVIEWS_DATA so the page never shows invented totals.
export const GLOBAL_REVIEW_STATS = {
  averageRating: REVIEWS_DATA.length
    ? Math.round((REVIEWS_DATA.reduce((sum, r) => sum + r.rating, 0) / REVIEWS_DATA.length) * 10) / 10
    : 0,
  totalReviews: REVIEWS_DATA.length,
  satisfactionPercentage: REVIEWS_DATA.length
    ? Math.round((REVIEWS_DATA.filter((r) => r.rating >= 4).length / REVIEWS_DATA.length) * 100)
    : 0,
  verifiedPurchases: REVIEWS_DATA.length
    ? `${Math.round((REVIEWS_DATA.filter((r) => r.verifiedBuyer).length / REVIEWS_DATA.length) * 100)}%`
    : "0%",
  ratingBreakdown: [5, 4, 3, 2, 1].map((stars) => {
    const count = REVIEWS_DATA.filter((r) => r.rating === stars).length;
    return { stars, percentage: REVIEWS_DATA.length ? Math.round((count / REVIEWS_DATA.length) * 100) : 0, count };
  })
};

export function getReviewsForProduct(slug: string): CustomerReview[] {
  // Only this product's own reviews, never another product's.
  return REVIEWS_DATA.filter((r) => r.productSlug === slug);
}
