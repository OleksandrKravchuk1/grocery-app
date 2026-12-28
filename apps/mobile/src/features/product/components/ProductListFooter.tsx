import { useAppTheme } from "@/src/context/ThemeContext";
import { ActivityIndicator, Pressable, StyleSheet, Text } from "react-native";

type Props = {
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
};

export function ProductListFooter({ isLoading, isError, onRetry }: Props) {
  const { colors: theme } = useAppTheme();

  if (isLoading) {
    return <ActivityIndicator color={theme.accent} style={styles.footer} accessibilityLabel="Loading more products" />;
  }

  if (isError) {
    return (
      <Pressable style={styles.footer} onPress={onRetry} accessibilityRole="button" accessibilityLabel="Retry loading more products">
        <Text style={[styles.text, { color: theme.text }]}>Could not load more products. Tap to retry.</Text>
      </Pressable>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  footer: {
    paddingVertical: 16,
  },
  text: {
    fontSize: 14,
    textAlign: "center",
  },
});
