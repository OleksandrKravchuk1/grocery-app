import { SearchBar } from "@/src/features/search/ui/components/SearchBar";
import { useAppTheme } from "@/src/context/ThemeContext";
import { useSearchFilters } from "@/src/features/search/hooks/useSearchFilters";
import { useInsets } from "@/src/hooks/useInsets";
import { ProductCard } from "@/src/features/product/ui/components/ProductCard";
import { ProductListFooter } from "@/src/features/product/ui/components/ProductListFooter";
import { SearchFiltersButton } from "@/src/features/search/ui/components/filters/SearchFiltersButton";
import { useSearchScreen } from "@/src/features/search/hooks/useSearchScreen";
import { ActivityIndicator, FlatList, RefreshControl, StyleSheet, Text, View } from "react-native";

export function SearchView() {
  const { colors: theme } = useAppTheme();
  const { topInset, tabBarInset } = useInsets();
  const { activeCount } = useSearchFilters();
  const {
    query,
    setQuery,
    trimmedQuery,
    results,
    isLoading: loading,
    isError,
    error,
    hasMore,
    isLoadingMore,
    isLoadMoreError,
    loadMore,
    refreshing,
    refresh,
    favoriteIds,
    toggleFavorite,
  } = useSearchScreen();

  const renderEmpty = () => {
    if (loading) return null;

    if (trimmedQuery && isError) {
      return (
        <View style={styles.emptyState}>
          <Text style={[styles.emptyTitle, { color: theme.text }]}>
            Search failed
          </Text>
          <Text style={[styles.emptySubtitle, { color: theme.muted }]}>
            {error}
          </Text>
        </View>
      );
    }

    if (trimmedQuery) {
      return (
        <View style={styles.emptyState}>
          <Text style={[styles.emptyTitle, { color: theme.text }]}>
            Nothing found
          </Text>
          <Text style={[styles.emptySubtitle, { color: theme.muted }]}>
            Try a different keyword or adjust filters
          </Text>
        </View>
      );
    }

    return (
      <View style={styles.emptyState}>
        <Text style={[styles.emptyTitle, { color: theme.text }]}>
          Search products
        </Text>
        <Text style={[styles.emptySubtitle, { color: theme.muted }]}>
          Start typing to find items quickly
        </Text>
      </View>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.screen }]}>
      <SearchBar
        value={query}
        onChangeText={setQuery}
        onClear={() => setQuery("")}
        topInset={topInset}
      />

      <View style={styles.actionsRow}>
        <SearchFiltersButton />

        <Text style={[styles.filtersInfo, { color: theme.muted }]}>
          {activeCount > 0 ? `${activeCount} active filter(s)` : "No active filters"}
        </Text>
      </View>

      {trimmedQuery ? (
        <Text style={[styles.meta, { color: theme.muted }]}>
          {loading ? "Searching..." : `${results.length}${hasMore ? "+" : ""} result(s) for "${trimmedQuery}"`}
        </Text>
      ) : null}

      {loading ? (
        <ActivityIndicator color={theme.accent} style={styles.loader} accessibilityLabel="Loading search results" />
      ) : (
        <FlatList
          data={results}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={[styles.listContent, { paddingBottom: tabBarInset + 24 }]}
          keyboardShouldPersistTaps="handled"
          accessibilityRole="list"
          accessibilityLabel="Search results"
          accessibilityHint="Browse the products that match your search and filters"
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={refresh}
              tintColor={theme.accent}
              colors={[theme.accent]}
            />
          }
          ListEmptyComponent={renderEmpty}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            <ProductListFooter isLoading={isLoadingMore} isError={isLoadMoreError} onRetry={loadMore} />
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
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  actionsRow: {
    marginTop: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  filtersInfo: {
    flex: 1,
    textAlign: "right",
    fontSize: 12,
  },
  loader: {
    marginTop: 24,
  },
  meta: {
    marginTop: 12,
    marginBottom: 8,
    fontSize: 13,
  },
  listContent: {
    paddingTop: 8,
  },
  row: {
    justifyContent: "space-between",
    marginBottom: 16,
  },
  card: {
    width: "48%",
    marginRight: 0,
  },
  emptyState: {
    marginTop: 40,
    alignItems: "center",
    paddingHorizontal: 24,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
    textAlign: "center",
  },
  emptySubtitle: {
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
  },
});