import { PRICE_PRESETS, SORT_OPTIONS } from "@/src/features/search/constants/searchConstants";
import { useSearchFiltersForm } from "@/src/features/search/hooks/useSearchFiltersForm";
import { Button, Form, Picker, Section, Text } from "@expo/ui/swift-ui";
import { bold, frame, labelsHidden, pickerStyle, tag } from "@expo/ui/swift-ui/modifiers";

// A SwiftUI tag cannot be null, so "All" needs its own value.
const ALL_CATEGORIES = 0;

export function SearchFiltersSheetForm({ onApplied }: { onApplied: () => void }) {
  const {
    categories,
    categoryId,
    setCategoryId,
    pricePreset,
    setPricePreset,
    sortBy,
    setSortBy,
    apply,
  } = useSearchFiltersForm(onApplied);

  return (
    <Form>
      <Section>
        <Picker
          label="Category"
          selection={categoryId ?? ALL_CATEGORIES}
          onSelectionChange={(id) => setCategoryId(id === ALL_CATEGORIES ? null : id)}
          modifiers={[pickerStyle("menu")]}
        >
          <Text modifiers={[tag(ALL_CATEGORIES)]}>All</Text>
          {categories.map((category) => (
            <Text key={category.id} modifiers={[tag(category.id)]}>
              {category.name}
            </Text>
          ))}
        </Picker>
      </Section>

      <Section title="Price">
        <Picker
          label="Price"
          selection={pricePreset}
          onSelectionChange={setPricePreset}
          modifiers={[pickerStyle("inline"), labelsHidden()]}
        >
          {PRICE_PRESETS.map((preset) => (
            <Text key={preset.key} modifiers={[tag(preset.key)]}>
              {preset.label}
            </Text>
          ))}
        </Picker>
      </Section>

      <Section title="Sort by">
        <Picker
          label="Sort by"
          selection={sortBy}
          onSelectionChange={setSortBy}
          modifiers={[pickerStyle("inline"), labelsHidden()]}
        >
          {SORT_OPTIONS.map((option) => (
            <Text key={option.key} modifiers={[tag(option.key)]}>
              {option.label}
            </Text>
          ))}
        </Picker>
      </Section>

      <Section>
        <Button onPress={apply}>
          <Text modifiers={[bold(), frame({ maxWidth: Infinity })]}>Apply</Text>
        </Button>
      </Section>
    </Form>
  );
}
