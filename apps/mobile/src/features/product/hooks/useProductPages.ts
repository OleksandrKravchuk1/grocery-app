import { getProductsPage, PRODUCTS_PAGE_SIZE, type ProductFilters } from "@/src/features/product/api/products";
import { SearchProductItem } from "@/src/types/product";
import { useInfiniteQuery, type InfiniteData } from "@tanstack/react-query";

// A product added between two requests shifts the pages, so one item can arrive twice.
function toUniqueProducts(data: InfiniteData<SearchProductItem[]>) {
  return [...new Map(data.pages.flat().map((product) => [product.id, product])).values()];
}

export function useProductPages(filters: ProductFilters, enabled: boolean) {
  const query = useInfiniteQuery({
    queryKey: ["products", filters],
    queryFn: ({ pageParam, signal }) => getProductsPage(filters, pageParam, signal),
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) =>
      lastPage.length < PRODUCTS_PAGE_SIZE ? undefined : allPages.length,
    select: toUniqueProducts,
    enabled,
  });

  return {
    products: query.data ?? [],
    isLoading: query.isLoading,
    // Only a failed first load: a failed next page keeps the products on screen.
    isError: query.isLoadingError,
    error: query.error instanceof Error ? query.error.message : null,
    hasMore: query.hasNextPage,
    isLoadingMore: query.isFetchingNextPage,
    isLoadMoreError: query.isFetchNextPageError,
    loadMore: () => {
      if (query.hasNextPage && !query.isFetching) void query.fetchNextPage();
    },
    refetch: query.refetch,
  };
}
