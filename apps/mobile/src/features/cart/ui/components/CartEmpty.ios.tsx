import { useAppTheme } from "@/src/context/ThemeContext";
import { SymbolView } from "expo-symbols";
import { StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function CartEmpty() {
  const { colors: theme } = useAppTheme();
  const insets = useSafeAreaInsets();

  // The insets keep the content in the middle between the header and the tab bar.
  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.screen,
          paddingTop: insets.top + 56,
          paddingBottom: insets.bottom,
        },
      ]}
    >
      <SymbolView name="cart" size={72} tintColor={theme.muted} />
      <Text style={[styles.title, { color: theme.text }]}>Your cart is empty</Text>
      <Text style={[styles.subtitle, { color: theme.muted }]}>
        Products you add will appear here
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    gap: 8,
  },
  title: {
    marginTop: 8,
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 15,
    textAlign: "center",
  },
});
