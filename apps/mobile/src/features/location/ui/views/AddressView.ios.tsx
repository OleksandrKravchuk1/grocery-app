import { useAppTheme } from "@/src/context/ThemeContext";
import { GLASS_BUTTON_STYLE } from "@/src/lib/glassButton";
import { Button, Host, HStack, Image, Text } from "@expo/ui/swift-ui";
import {
  accessibilityHint,
  accessibilityLabel,
  bold,
  buttonBorderShape,
  buttonStyle,
  controlSize,
  font,
  foregroundStyle,
  frame,
  lineLimit,
  truncationMode,
} from "@expo/ui/swift-ui/modifiers";
import { router } from "expo-router";
import { StyleSheet } from "react-native";

export function AddressView({ address }: { address: string }) {
  const { colors: theme, isDark } = useAppTheme();

  return (
    <Host
      style={styles.host}
      matchContents={{ vertical: true }}
      alignment="leading"
      colorScheme={isDark ? "dark" : "light"}
      seedColor={theme.accent}
    >
      <Button
        onPress={() => router.push("/(modals)/location-picker")}
        modifiers={[
          buttonStyle(GLASS_BUTTON_STYLE),
          buttonBorderShape("capsule"),
          controlSize("large"),
          accessibilityLabel(`Current delivery address: ${address}`),
          accessibilityHint("Opens the location picker to select your delivery address"),
        ]}
      >
        <HStack spacing={8} modifiers={[frame({ minHeight: 24 })]}>
          <Image systemName="mappin.and.ellipse" size={20} color={theme.text} />
          <Text
            modifiers={[
              font({ textStyle: "body" }),
              bold(),
              lineLimit(1),
              truncationMode("tail"),
              foregroundStyle(theme.text),
            ]}
          >
            {address}
          </Text>
          <Image systemName="chevron.down" size={12} color={theme.muted} />
        </HStack>
      </Button>
    </Host>
  );
}

const styles = StyleSheet.create({
  host: {
    flex: 1,
    marginRight: 12,
  },
});
