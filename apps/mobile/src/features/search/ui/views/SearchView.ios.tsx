import { useAppTheme } from "@/src/context/ThemeContext";
import { useRecentSearches } from "@/src/features/search/hooks/useRecentSearches";
import { useSearchScreen } from "@/src/features/search/hooks/useSearchScreen";
import { SearchFiltersMenu } from "@/src/features/search/ui/components/filters/SearchFiltersMenu.ios";
import { RecentSearches } from "@/src/features/search/ui/components/results/RecentSearches.ios";
import { SearchMessage } from "@/src/features/search/ui/components/results/SearchMessage.ios";
import { SearchResults } from "@/src/features/search/ui/components/results/SearchResults.ios";
import { Stack } from "expo-router";
import { useRef } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import type { SearchBarCommands } from "react-native-screens";

export function SearchView() {
  const { colors: theme } = useAppTheme();
  const searchBarRef = useRef<SearchBarCommands>(null!);
  const search = useSearchScreen();
  const { recent, add, clear } = useRecentSearches();
  const { trimmedQuery, setQuery } = search;

  const repeatSearch = (text: string) => {
    // The native field owns its text and does not report a change made from code.
    searchBarRef.current?.setText(text);
    searchBarRef.current?.blur();
    setQuery(text);
    add(text);
  };

  const renderContent = () => {
    if (trimmedQuery) {
      return <SearchResults search={search} onOpenProduct={() => add(trimmedQuery)} />;
    }
    if (recent.length > 0) {
      return <RecentSearches searches={recent} onSelect={repeatSearch} onClear={clear} />;
    }
    return (
      <ScrollView contentInsetAdjustmentBehavior="automatic" keyboardDismissMode="on-drag">
        <SearchMessage title="Search products" subtitle="Start typing to find items quickly" />
      </ScrollView>
    );
  };

  return (
    <>
      <Stack.SearchBar
        ref={searchBarRef}
        // Keeps the field in the header, next to the filter menu, and not in the tab bar.
        placement="stacked"
        // The system color and inputBg blend in with the light screen background.
        barTintColor={theme.border}
        textColor={theme.text}
        placeholder="Find products"
        autoCapitalize="none"
        hideNavigationBar={false}
        hideWhenScrolling={false}
        obscureBackground={false}
        onChangeText={(event) => setQuery(event.nativeEvent.text)}
        onSearchButtonPress={(event) => add(event.nativeEvent.text.trim())}
      />
      <SearchFiltersMenu />
      <View style={[styles.container, { backgroundColor: theme.screen }]}>{renderContent()}</View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
