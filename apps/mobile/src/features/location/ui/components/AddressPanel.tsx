import { useAppTheme } from "@/src/context/ThemeContext";
import type { AddressPanelProps } from "@/src/features/location/types/locationTypes";
import { Button, StyleSheet, Text, View } from "react-native";

export function AddressPanel({ address, canConfirm, onConfirm }: AddressPanelProps) {
  const { colors: theme } = useAppTheme();

  return (
    <View style={styles.panel}>
      <Text style={{ color: theme.text }} numberOfLines={2} accessibilityRole="text">
        {address}
      </Text>
      <Button
        title="Use this location"
        onPress={onConfirm}
        disabled={!canConfirm}
        accessibilityLabel="Use this location"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    padding: 16,
    gap: 10,
  },
});
