import { useSearchFilters } from "@/src/features/search/hooks/useSearchFilters";
import { useCategory } from "@/src/features/category/hooks/useCategory";
import { useState } from "react";

export function useSearchFiltersForm(onApplied: () => void) {
  const { categories } = useCategory();
  const { filters, setFilters } = useSearchFilters();

  const [categoryId, setCategoryId] = useState(filters.categoryId);
  const [pricePreset, setPricePreset] = useState(filters.pricePreset);
  const [sortBy, setSortBy] = useState(filters.sortBy);

  const apply = () => {
    setFilters({ categoryId, pricePreset, sortBy });
    onApplied();
  };

  return {
    categories,
    categoryId,
    setCategoryId,
    pricePreset,
    setPricePreset,
    sortBy,
    setSortBy,
    apply,
  };
}