import { useAppTheme } from "@/src/context/ThemeContext";
import { formatPrice } from "@/src/features/checkout/utils/checkout";
import { Button, Host, LabeledContent, Text, VStack } from "@expo/ui/swift-ui";
import {
  bold,
  buttonStyle,
  controlSize,
  disabled,
  font,
  foregroundStyle,
  frame,
  monospacedDigit,
  padding,
} from "@expo/ui/swift-ui/modifiers";

type Props = {
  total: number;
  isPaying: boolean;
  canPay: boolean;
  onPay: () => void;
};

export function CheckoutPayBar({ total, isPaying, canPay, onPay }: Props) {
  const { colors: theme, isDark } = useAppTheme();

  return (
    <Host
      matchContents={{ vertical: true }}
      colorScheme={isDark ? "dark" : "light"}
      seedColor={theme.accent}
    >
      <VStack spacing={12} modifiers={[padding({ horizontal: 16, vertical: 12 })]}>
        <LabeledContent label="Total">
          <Text
            modifiers={[
              font({ textStyle: "title3" }),
              bold(),
              monospacedDigit(),
              foregroundStyle(theme.text),
            ]}
          >
            {formatPrice(total)}
          </Text>
        </LabeledContent>
        <Button
          onPress={onPay}
          modifiers={[buttonStyle("borderedProminent"), controlSize("large"), disabled(!canPay)]}
        >
          <Text modifiers={[bold(), frame({ maxWidth: Infinity })]}>
            {isPaying ? "Processing…" : "Pay"}
          </Text>
        </Button>
      </VStack>
    </Host>
  );
}
