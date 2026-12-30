import { palette } from "@/src/constants/colors";
import type { ThemeColors } from "@/src/context/ThemeContext";
import type { PaymentSheet } from "@stripe/stripe-react-native";

export function getPaymentSheetAppearance(theme: ThemeColors): PaymentSheet.AppearanceParams {
  return {
    colors: {
      primary: theme.accent,
      background: theme.screen,
      componentBackground: theme.card,
      componentBorder: theme.border,
      componentDivider: theme.border,
      primaryText: theme.text,
      secondaryText: theme.muted,
      componentText: theme.text,
      placeholderText: theme.muted,
      icon: theme.text,
    },
    shapes: {
      borderRadius: 12,
    },
    primaryButton: {
      shapes: {
        borderRadius: 10,
      },
      colors: {
        background: theme.accent,
        text: palette.white,
      },
    },
  };
}
