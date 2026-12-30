import { ErrorView } from "@/src/components/feedback/ErrorView";
import { useAppTheme } from "@/src/context/ThemeContext";
import { ProductCard } from "@/src/features/product/ui/components/ProductCard";
import { ProductListFooter } from "@/src/features/product/ui/components/ProductListFooter";
import type { SearchScreenState } from "@/src/features/search/hooks/useSearchScreen";
import { SearchMessage } from "@/src/features/search/ui/components/results/SearchMessage.ios";
import { ActivityIndicator, FlatList, RefreshControl, StyleSheet, Text } from "react-native";

type Props = {
  search: SearchScreenState;
  onOpenProduct: () => void;
};

export function SearchResults({ search, onOpenProduct }: Props) {
  const { colors: theme } = useAppTheme();
  const { results, isLoading, hasMore, favoriteIds, toggleFavorite } = search;

  if (search.isError && !isLoading) {
    return <ErrorView message={search.error} onRetry={search.refresh} />;
  }

  return (
    <FlatList
      data={isLoading ? [] : results}
      keyExtractor={(item) => item.id.toString()}
      numColumns={2}
      contentInsetAdjustmentBehavior="automatic"
      columnWrapperStyle={styles.row}
      contentContainerStyle={styles.content}
      keyboardDismissMode="on-drag"
      keyboardShouldPersistTaps="handled"
      accessibilityRole="list"
      accessibilityLabel="Search results"
      refreshControl={
        <RefreshControl
          refreshing={search.refreshing}
          onRefresh={search.refresh}
          tintColor={theme.accent}
        />
      }
      ListHeaderComponent={
        !isLoading && results.length > 0 ? (
          <Text style={[styles.count, { color: theme.muted }]}>
            {`${results.length}${hasMore ? "+" : ""} ${results.length === 1 ? "result" : "results"}`}
          </Text>
        ) : undefined
      }
      ListEmptyComponent={
        isLoading ? (
          <ActivityIndicator
            color={theme.accent}
            style={styles.loader}
            accessibilityLabel="Loading search results"
          />
        ) : (
          <SearchMessage
            title="Nothing found"
            subtitle="Try a different keyword or change the filters"
          />
        )
      }
      onEndReached={search.loadMore}
      onEndReachedThreshold={0.5}
      ListFooterComponent={
        <ProductListFooter
          isLoading={search.isLoadingMore}
          isError={search.isLoadMoreError}
          onRetry={search.loadMore}
        />
      }
      renderItem={({ item }) => (
        <ProductCard
          id={item.id}
          image={item.image}
          title={item.title}
          rating={item.rating}
          price={item.price}
          cardStyle={styles.card}
          isFavorite={favoriteIds.includes(item.id)}
          onAddToFavoritesPress={() => toggleFavorite(item.id)}
          onOpen={onOpenProduct}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  count: {
    marginBottom: 12,
    fontSize: 13,
  },
  loader: {
    marginTop: 40,
  },
  row: {
    justifyContent: "space-between",
    marginBottom: 16,
  },
  card: {
    width: "48%",
    marginRight: 0,
  },
});
