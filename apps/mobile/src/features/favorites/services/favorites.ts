import { addFavorite, getFavorites, removeFavorite, type FavoriteRow } from "@/src/features/favorites/api/favorites";

export async function getFavoriteIds(userId: string) {
  const data = await getFavorites();
  return (data ?? []).map((item: FavoriteRow) => item.product_id);
}

export async function toggleFavorite(userId: string, productId: number, favoriteIds: number[]) {
  const isFavorite = favoriteIds.includes(productId);

  if (isFavorite) {
    await removeFavorite(productId);
  } else {
    await addFavorite(productId);
  }
}
