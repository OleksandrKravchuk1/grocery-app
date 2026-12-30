import { useAppTheme } from "@/src/context/ThemeContext";
import type { CategoryButtonProps } from "@/src/features/category/types/categoryTypes";
import { Pressable, StyleSheet, Text } from "react-native";

export function CategoryButton({ category, onPress }: CategoryButtonProps) {
  const { colors: theme } = useAppTheme();

  return (
    <Pressable
      style={[styles.button, { backgroundColor: theme.imageContainer }]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={category.name}
    >
      <Text style={styles.icon}>{category.icon}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 72,
    height: 72,
    borderRadius: 36,
    justifyContent: "center",
    alignItems: "center",
  },
  icon: {
    fontSize: 26,
  },
});
