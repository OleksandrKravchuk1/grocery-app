import { useAppTheme } from "@/src/context/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, StyleSheet } from "react-native";

export function SearchFiltersButton() {
  const { colors: theme } = useAppTheme();

  return (
    <Pressable
      style={[styles.button, { borderColor: theme.inputBorder, backgroundColor: theme.inputBg }]}
      onPress={() => router.push("/(modals)/search-filters")}
      accessibilityRole="button"
      accessibilityLabel="Open filters"
      accessibilityHint="Opens the search filters modal"
    >
      <Ionicons name="filter-circle-outline" size={24} color={theme.text} accessible={false} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 40,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
