import { CategoryEmptyComponent } from "@/src/features/category/ui/components/CategoryEmptyComponent";
import { ErrorView } from "@/src/components/feedback/ErrorView";
import { LoadingView } from "@/src/components/feedback/LoadingView";
import { useAppTheme } from "@/src/context/ThemeContext";
import { useInsets } from "@/src/hooks/useInsets";
import { useFavoriteProducts } from "@/src/features/favorites/hooks/useFavoriteProducts";
import { ProductCard } from "@/src/features/product/ui/components/ProductCard";
import { ProductListFooter } from "@/src/features/product/ui/components/ProductListFooter";
import { useCategoryProducts } from "@/src/features/product/hooks/useCategoryProducts";
import { useFadeInSlideUp } from "@/src/hooks/animations/useFadeInSlideUp";
import { StyleSheet, View } from "react-native";
import Animated from "react-native-reanimated";

export function CategoryProductsView({ categoryId }: { categoryId: number }) {
  const { colors: theme } = useAppTheme();
  const { tabBarInset } = useInsets();
  const { favoriteIds, toggleFavorite } = useFavoriteProducts();

  const { error, isError, isLoading, products, loadMore, isLoadingMore, isLoadMoreError } = useCategoryProducts(categoryId);

  const animatedStyle = useFadeInSlideUp(isLoading || isError);

  if (isLoading) return <LoadingView accessibilityLabel="Loading products" />;

  if (isError) return <ErrorView message={error} />;

  return (
    <Animated.View style={[animatedStyle, { backgroundColor: theme.screen, flex: 1 }]}>
      <Animated.FlatList
        data={products}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: tabBarInset + 12 },
          products.length === 0 && { flexGrow: 1, justifyContent: "center", paddingTop: 0 }
        ]}
        accessibilityRole='list'
        accessibilityLabel={`Products in category ${categoryId}`}
        accessibilityHint='Browse the products in this category'
        renderItem={({ item }) => (
          <View style={styles.itemWrapper}>
            <ProductCard
              id={item.id}
              image={item.image}
              title={item.title}
              rating={item.rating}
              price={item.price}
              cardStyle={styles.gridCard}
              isFavorite={favoriteIds.includes(item.id)}
              onAddToFavoritesPress={() => toggleFavorite(item.id)}
            />
          </View>
        )}
        ListEmptyComponent={<CategoryEmptyComponent />}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          <ProductListFooter isLoading={isLoadingMore} isError={isLoadMoreError} onRetry={loadMore} />
        }
      />
    </Animated.View>
  );
};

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