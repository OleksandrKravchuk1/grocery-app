import { useSearchFilters } from "@/src/features/search/hooks/useSearchFilters";
import { useProductPages } from "@/src/features/product/hooks/useProductPages";
import { getPriceRange } from "@/src/features/search/utils/searchFilters";
import { useEffect, useState } from "react";

const DEBOUNCE_MS = 300;

export function useProductSearch(query: string) {
  const { filters } = useSearchFilters();
  const [search, setSearch] = useState(query);

  useEffect(() => {
    const timeout = setTimeout(() => setSearch(query), DEBOUNCE_MS);
    return () => clearTimeout(timeout);
  }, [query]);

  const pages = useProductPages(
    {
      search,
      categoryId: filters.categoryId,
      sortBy: filters.sortBy,
      ...getPriceRange(filters.pricePreset),
    },
    search !== "",
  );

  return {
    ...pages,
    // Results on screen still belong to the previous text until the debounce ends.
    isLoading: query !== "" && (pages.isLoading || search !== query),
  };
}
