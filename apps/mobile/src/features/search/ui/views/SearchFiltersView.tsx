import { palette } from "@/src/constants/colors";
import { useAppTheme } from "@/src/context/ThemeContext";
import SearchFiltersForm from "@/src/features/search/ui/components/filters/SearchFiltersForm";
import { useSearchFiltersForm } from "@/src/features/search/hooks/useSearchFiltersForm";
import { useInsets } from "@/src/hooks/useInsets";
import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export function SearchFiltersView() {
  const { colors: theme } = useAppTheme();
  const { topInset } = useInsets();
  const {
    categories,
    categoryId,
    setCategoryId,
    pricePreset,
    setPricePreset,
    sortBy,
    setSortBy,
    apply,
  } = useSearchFiltersForm(() => router.back());

  return (
    <View style={[styles.container, { paddingTop: topInset, backgroundColor: theme.screen }]} accessibilityViewIsModal>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <SearchFiltersForm
          categories={categories}
          selectedCategoryId={categoryId}
          onSelectCategory={setCategoryId}
          selectedPricePreset={pricePreset}
          onSelectPricePreset={setPricePreset}
          selectedSortBy={sortBy}
          onSelectSortBy={setSortBy}
        />

        <Pressable
          style={[styles.applyButton, { backgroundColor: theme.accent }]}
          onPress={apply}
          accessibilityRole="button"
          accessibilityLabel="Apply filters"
          accessibilityHint="Applies the selected category, price, and sort filters"
        >
          <Text style={styles.applyButtonText}>Apply</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    gap: 20,
  },
  applyButton: {
    marginTop: 8,
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  applyButtonText: {
    color: palette.white,
    fontSize: 16,
    fontWeight: "700",
  },
});