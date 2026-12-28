import { api } from '@/src/api/client';
import { SearchProductItem, SearchSortBy } from "@/src/types/product";

export const PRODUCTS_PAGE_SIZE = 20;

export type ProductFilters = {
  categoryId?: number | null;
  search?: string;
  minPrice?: number | null;
  maxPrice?: number | null;
  sortBy?: SearchSortBy;
}

export const mapProduct = (item: any) => ({
  ...item,
  price: parseFloat(item.price || 0),
  rating: parseFloat(item.rating || 0),
  image: item.media?.filename
    ? `${process.env.EXPO_PUBLIC_SUPABASE_URL}/storage/v1/object/public/products/${item.media.filename}`
    : '',
});

export async function getProductsPage(
  { sortBy, ...filters }: ProductFilters,
  page: number,
  signal?: AbortSignal,
): Promise<SearchProductItem[]> {
  const { data } = await api.get('/products', {
    // axios leaves out null and undefined params.
    params: {
      ...filters,
      sortBy: sortBy === "relevance" ? "title_asc" : sortBy,
      skip: page * PRODUCTS_PAGE_SIZE,
      take: PRODUCTS_PAGE_SIZE,
    },
    signal,
  });
  return data.map(mapProduct);
}

export async function getProductById(id: number | undefined) {
  if (id === undefined) {
    throw new Error("Product ID is required");
  }
  const { data } = await api.get(`/products/${id}`);
  return data ? mapProduct(data) : null;
}
