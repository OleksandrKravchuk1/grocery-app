import { useCategory } from "@/src/features/category/hooks/useCategory";
import { PRICE_PRESETS, SORT_OPTIONS } from "@/src/features/search/constants/searchConstants";
import { useSearchFilters } from "@/src/features/search/hooks/useSearchFilters";
import { Stack } from "expo-router";

/** The filter menu in the header. A choice applies at once. */
export function SearchFiltersMenu() {
  const { categories } = useCategory();
  const { filters, activeCount, setFilters, resetFilters } = useSearchFilters();
  const { categoryId, pricePreset, sortBy } = filters;

  // The header reads these elements without rendering them, so they cannot be moved
  // into components of their own.
  return (
    <Stack.Toolbar placement="right">
      <Stack.Toolbar.Menu
        icon={
          activeCount > 0
            ? "line.3.horizontal.decrease.circle.fill"
            : "line.3.horizontal.decrease.circle"
        }
        accessibilityLabel={activeCount > 0 ? `Filters, ${activeCount} active` : "Filters"}
      >
        <Stack.Toolbar.Menu title="Category">
          <Stack.Toolbar.MenuAction
            isOn={categoryId === null}
            onPress={() => setFilters({ ...filters, categoryId: null })}
          >
            All
          </Stack.Toolbar.MenuAction>
          {categories.map(({ id, name }) => (
            <Stack.Toolbar.MenuAction
              key={id}
              isOn={categoryId === id}
              onPress={() => setFilters({ ...filters, categoryId: id })}
            >
              {name}
            </Stack.Toolbar.MenuAction>
          ))}
        </Stack.Toolbar.Menu>

        <Stack.Toolbar.Menu title="Price">
          {PRICE_PRESETS.map(({ key, label }) => (
            <Stack.Toolbar.MenuAction
              key={key}
              isOn={pricePreset === key}
              onPress={() => setFilters({ ...filters, pricePreset: key })}
            >
              {label}
            </Stack.Toolbar.MenuAction>
          ))}
        </Stack.Toolbar.Menu>

        <Stack.Toolbar.Menu inline title="Sort by">
          {SORT_OPTIONS.map(({ key, label }) => (
            <Stack.Toolbar.MenuAction
              key={key}
              isOn={sortBy === key}
              onPress={() => setFilters({ ...filters, sortBy: key })}
            >
              {label}
            </Stack.Toolbar.MenuAction>
          ))}
        </Stack.Toolbar.Menu>

        <Stack.Toolbar.MenuAction destructive disabled={activeCount === 0} onPress={resetFilters}>
          Reset filters
        </Stack.Toolbar.MenuAction>
      </Stack.Toolbar.Menu>
    </Stack.Toolbar>
  );
}
