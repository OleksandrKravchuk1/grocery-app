import { useProductPages } from "@/src/features/product/hooks/useProductPages";

export function useCategoryProducts(categoryId: number) {
  return useProductPages({ categoryId }, Number.isFinite(categoryId));
}
