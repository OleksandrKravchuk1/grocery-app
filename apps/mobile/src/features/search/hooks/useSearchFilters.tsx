import { PricePreset } from "@/src/features/search/types/searchTypes";
import { SearchSortBy } from "@/src/types/product";
import { createContext, ReactNode, useContext, useMemo, useState } from "react";

type SearchFilters = {
  categoryId: number | null;
  pricePreset: PricePreset;
  sortBy: SearchSortBy;
};

type SearchFiltersContextValue = {
  filters: SearchFilters;
  activeCount: number;
  setFilters: (next: SearchFilters) => void;
  resetFilters: () => void;
};

const DEFAULT_FILTERS: SearchFilters = {
  categoryId: null,
  pricePreset: "all",
  sortBy: "relevance",
};

function countActiveFilters({ categoryId, pricePreset, sortBy }: SearchFilters) {
  return [
    categoryId !== DEFAULT_FILTERS.categoryId,
    pricePreset !== DEFAULT_FILTERS.pricePreset,
    sortBy !== DEFAULT_FILTERS.sortBy,
  ].filter(Boolean).length;
}

const SearchFiltersContext = createContext<SearchFiltersContextValue | undefined>(undefined);

export function SearchFiltersProvider({ children }: { children: ReactNode }) {
  const [filters, setFiltersState] = useState<SearchFilters>(DEFAULT_FILTERS);

  const value = useMemo<SearchFiltersContextValue>(() => ({
    filters,
    activeCount: countActiveFilters(filters),
    setFilters: setFiltersState,
    resetFilters: () => setFiltersState(DEFAULT_FILTERS),
  }), [filters]);

  return <SearchFiltersContext.Provider value={value}>{children}</SearchFiltersContext.Provider>;
}

export function useSearchFilters() {
  const context = useContext(SearchFiltersContext);

  if (!context) {
    throw new Error("useSearchFilters must be used within a SearchFiltersProvider");
  }

  return context;
}

