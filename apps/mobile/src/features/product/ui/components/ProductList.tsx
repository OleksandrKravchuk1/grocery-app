import { ErrorView } from "@/src/components/feedback/ErrorView";
import { LoadingView } from "@/src/components/feedback/LoadingView";
import { useFavoriteProducts } from "@/src/features/favorites/hooks/useFavoriteProducts";
import { ProductCard } from "@/src/features/product/ui/components/ProductCard";
import { useCategoryProducts } from "@/src/features/product/hooks/useCategoryProducts";
import { CardListProps } from "@/src/types/product";
import { FlatList } from "react-native";

export function ProductList({ category_id }: CardListProps) {
  const { products, isLoading, isError, error } = useCategoryProducts(category_id);
  const { favoriteIds, isLoading: isFavoritesLoading, toggleFavorite } = useFavoriteProducts();

  if (isLoading || isFavoritesLoading) return <LoadingView accessibilityLabel="Loading products" />
  if (isError) return <ErrorView message={error || "Failed to load products"} />

  return (
    <FlatList
      data={products.slice(0, 5)}
      keyExtractor={(item) => String(item.id)}
      horizontal={true}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 16 }}
      renderItem={({ item }) => (
        <ProductCard
          id={item.id}
          image={item.image}
          title={item.title}
          rating={item.rating}
          price={item.price}
          isFavorite={favoriteIds.includes(item.id)}
          onAddToFavoritesPress={() => toggleFavorite(item.id)}
        />
      )}
    />
  )
};