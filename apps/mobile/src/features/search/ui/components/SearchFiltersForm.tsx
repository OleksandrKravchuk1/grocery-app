import { Chip } from "@/src/components/ui/Chip";
import { PRICE_PRESETS, SORT_OPTIONS } from "@/src/features/search/constants/searchConstants";
import { PricePreset } from "@/src/features/search/types/searchTypes";
import { useAppTheme } from "@/src/context/ThemeContext";
import { Category } from "@/src/types/category";
import { SearchSortBy } from "@/src/types/product";
import { ScrollView, StyleSheet, Text, View } from "react-native";

type Props = {
  categories: Category[];
  selectedCategoryId: number | null;
  onSelectCategory: (categoryId: number | null) => void;

  selectedPricePreset: PricePreset;
  onSelectPricePreset: (preset: PricePreset) => void;

  selectedSortBy: SearchSortBy;
  onSelectSortBy: (sortBy: SearchSortBy) => void;
};

export default function SearchFiltersForm({
  categories,
  selectedCategoryId,
  onSelectCategory,
  selectedPricePreset,
  onSelectPricePreset,
  selectedSortBy,
  onSelectSortBy,
}: Props) {
  const { colors: theme } = useAppTheme();

  return (
    <View style={styles.container}>
      <Text style={[styles.sectionTitle, { color: theme.text }]} accessibilityRole='header'>
        Category
      </Text>
      <ScrollView horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}
        accessibilityRole='list'
        accessibilityLabel='Category filters'
        accessibilityHint='Browse available category options'
      >
        <Chip label='All'
          selected={selectedCategoryId === null}
          onPress={() => onSelectCategory(null)}
        />
        {categories.map((category) => (
          <Chip key={category.id}
            label={category.name}
            selected={selectedCategoryId === category.id}
            onPress={() => onSelectCategory(category.id)}
          />
        ))}
      </ScrollView>

      <Text style={[styles.sectionTitle, { color: theme.text }]} accessibilityRole='header'>
        Price
      </Text>
      <ScrollView horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}
        accessibilityRole='list'
        accessibilityLabel='Price filters'
        accessibilityHint='Browse available price options'
      >
        {PRICE_PRESETS.map((preset) => (
          <Chip
            key={preset.key}
            label={preset.label}
            selected={selectedPricePreset === preset.key}
            onPress={() => onSelectPricePreset(preset.key)}
          />
        ))}
      </ScrollView>

      <Text style={[styles.sectionTitle, { color: theme.text }]} accessibilityRole='header'>
        Sort by
      </Text>
      <ScrollView horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}
        accessibilityRole='list'
        accessibilityLabel='Sort options'
        accessibilityHint='Browse available sort options'
      >
        {SORT_OPTIONS.map((option) => (
          <Chip
            key={option.key}
            label={option.label}
            selected={selectedSortBy === option.key}
            onPress={() => onSelectSortBy(option.key)}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  row: {
    gap: 8,
    paddingRight: 8,
  },
});
