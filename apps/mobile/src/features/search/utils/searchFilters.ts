import { PricePreset } from "@/src/features/search/types/searchTypes";

export function getPriceRange(pricePreset: PricePreset) {
  switch (pricePreset) {
    case "under_10":
      return { minPrice: null, maxPrice: 10 };
    case "10_25":
      return { minPrice: 10, maxPrice: 25 };
    case "over_25":
      return { minPrice: 25, maxPrice: null };
    default:
      return { minPrice: null, maxPrice: null };
  }
}
