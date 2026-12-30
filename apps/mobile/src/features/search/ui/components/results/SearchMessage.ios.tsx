import { useAppTheme } from "@/src/context/ThemeContext";
import { SymbolView } from "expo-symbols";
import { StyleSheet, Text, View } from "react-native";

type Props = {
  title: string;
  subtitle: string;
};

// The system ContentUnavailableView needs iOS 17.
export function SearchMessage({ title, subtitle }: Props) {
  const { colors: theme } = useAppTheme();

  return (
    <View style={styles.container}>
      <SymbolView name="magnifyingglass" size={48} tintColor={theme.muted} />
      <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
      <Text style={[styles.subtitle, { color: theme.muted }]}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 80,
    paddingHorizontal: 24,
    alignItems: "center",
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
