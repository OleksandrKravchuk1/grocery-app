import { useRouter } from "expo-router";
import React from "react";
import { FlatList, StyleSheet, View } from "react-native";

import { FavoriteSignInPlaceholder } from "@/src/features/favorites/ui/components/FavoriteSignInPlaceholder";
import { ErrorView } from "@/src/components/feedback/ErrorView";
import { LoadingView } from "@/src/components/feedback/LoadingView";
import { useAppTheme } from "@/src/context/ThemeContext";
import { useInsets } from "@/src/hooks/useInsets";
import { useAuth } from "@/src/features/auth/hooks/useAuth";
import { FavoriteEmptyComponent } from "@/src/features/favorites/ui/components/FavoriteEmptyComponent";
import { useFavoriteProducts } from "@/src/features/favorites/hooks/useFavoriteProducts";
import { ProductCard } from "@/src/features/product/ui/components/ProductCard";

export function FavoritesView() {
  const { colors: theme } = useAppTheme();
  const { tabBarInset } = useInsets();
  const router = useRouter();
  const { session } = useAuth();

  const { products, isLoading, error, removeFavorite } = useFavoriteProducts();

  if (!session) return <FavoriteSignInPlaceholder onSignInPress={() => router.push("/profile")} />;

  if (isLoading) return <LoadingView accessibilityLabel="Loading favourites" />;

  if (error) return <ErrorView message={error instanceof Error ? error.message : "Failed to load favorites"} />;

  return (
    <FlatList
      data={products}
      keyExtractor={(item) => item.id.toString()}
      numColumns={2}
      contentContainerStyle={[
        styles.listContent,
        { paddingBottom: tabBarInset + 16 },
        products.length === 0 && { flexGrow: 1, justifyContent: "center", paddingTop: 0 },
        { backgroundColor: theme.screen }
      ]}
      accessibilityRole="list"
      accessibilityLabel="Favourite products"
      accessibilityHint="Browse the products you have saved as favourites"
      renderItem={({ item }) => (
        <View style={styles.itemWrapper}>
          <ProductCard
            id={item.id}
            image={item.image}
            title={item.title}
            rating={item.rating}
            price={item.price}
            cardStyle={styles.gridCard}
            isFavorite={true}
            onAddToFavoritesPress={() => removeFavorite(item.id)}
          />
        </View>
      )}
      ListEmptyComponent={<FavoriteEmptyComponent />}
    />
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  listContent: {
    paddingHorizontal: 6,
    paddingVertical: 12,
    paddingTop: 150,
  },
  itemWrapper: {
    width: "50%",
    paddingHorizontal: 6,
    marginBottom: 12,
  },
  gridCard: {
    width: "100%",
    marginRight: 0,
  },
});
