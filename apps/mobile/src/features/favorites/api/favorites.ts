import { api } from "@/src/api/client";

export type FavoriteRow = {
  product_id: number;
  products: Record<string, unknown> | null;
};

export async function getFavorites() {
  const { data } = await api.get<FavoriteRow[]>('/favourites');
  return data;
}

export async function addFavorite(productId: number) {
  const { data } = await api.post(`/favourites/${productId}`);
  return data;
}
export async function removeFavorite(productId: number) {
  const { data } = await api.delete(`/favourites/${productId}`);
  return data;
}
