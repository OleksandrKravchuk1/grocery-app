import { useFavoriteProducts } from "@/src/features/favorites/hooks/useFavoriteProducts";
import { useProductSearch } from "@/src/features/search/hooks/useProductSearch";
import { useState } from "react";

export function useSearchScreen() {
  const [query, setQuery] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const { favoriteIds, toggleFavorite } = useFavoriteProducts();

  const trimmedQuery = query.trim();
  const { products, refetch, ...pages } = useProductSearch(trimmedQuery);

  const refresh = async () => {
    if (!trimmedQuery) return;

    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  return {
    ...pages,
    query,
    setQuery,
    trimmedQuery,
    results: trimmedQuery ? products : [],
    refreshing,
    refresh,
    favoriteIds,
    toggleFavorite,
  };
}

export type SearchScreenState = ReturnType<typeof useSearchScreen>;
