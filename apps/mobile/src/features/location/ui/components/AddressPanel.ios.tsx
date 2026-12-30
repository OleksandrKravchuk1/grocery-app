import { useAppTheme } from "@/src/context/ThemeContext";
import type { AddressPanelProps } from "@/src/features/location/types/locationTypes";
import { Button, Host, HStack, Image, Spacer, Text, VStack } from "@expo/ui/swift-ui";
import {
  bold,
  buttonBorderShape,
  buttonStyle,
  controlSize,
  disabled,
  foregroundStyle,
  frame,
  lineLimit,
  padding,
} from "@expo/ui/swift-ui/modifiers";

export function AddressPanel({ address, canConfirm, onConfirm }: AddressPanelProps) {
  const { colors: theme, isDark } = useAppTheme();

  return (
    <Host
      matchContents={{ vertical: true }}
      colorScheme={isDark ? "dark" : "light"}
      seedColor={theme.accent}
    >
      <VStack spacing={12} modifiers={[padding({ horizontal: 16, vertical: 12 })]}>
        {/* Room for two lines, so that the map does not resize with each address. */}
        <HStack spacing={12} modifiers={[frame({ minHeight: 44 })]}>
          <Image systemName="mappin.and.ellipse" color={theme.text} />
          <Text modifiers={[lineLimit(2), foregroundStyle(theme.text)]}>{address}</Text>
          <Spacer />
        </HStack>
        <Button
          onPress={onConfirm}
          modifiers={[
            buttonStyle("borderedProminent"),
            buttonBorderShape("capsule"),
            controlSize("large"),
            disabled(!canConfirm),
          ]}
        >
          <Text modifiers={[bold(), frame({ maxWidth: Infinity })]}>Use this location</Text>
        </Button>
      </VStack>
    </Host>
  );
}
