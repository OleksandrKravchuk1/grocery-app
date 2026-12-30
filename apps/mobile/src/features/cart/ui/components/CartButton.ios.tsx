import { useAppTheme } from "@/src/context/ThemeContext";
import { useCart } from "@/src/features/cart/hooks/useCart";
import { getCartItemCount } from "@/src/features/cart/utils/cartItems";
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
  monospacedDigit,
} from "@expo/ui/swift-ui/modifiers";
import { router } from "expo-router";

export function CartButton() {
  const { colors: theme, isDark } = useAppTheme();
  const { items } = useCart();
  const itemCount = getCartItemCount(items);

  return (
    <Host matchContents colorScheme={isDark ? "dark" : "light"} seedColor={theme.accent}>
      <Button
        onPress={() => router.push("/home/cart")}
        modifiers={[
          buttonStyle(GLASS_BUTTON_STYLE),
          buttonBorderShape("capsule"),
          controlSize("large"),
          accessibilityLabel(`Shopping Cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`),
          accessibilityHint("View items in your shopping cart"),
        ]}
      >
        {/* The same height as in the address button next to it, also without a number. */}
        <HStack spacing={6} modifiers={[frame({ minHeight: 24 })]}>
          <Image systemName="cart.fill" size={20} color={theme.text} />
          {itemCount > 0 ? (
            <Text
              modifiers={[
                font({ textStyle: "body" }),
                bold(),
                monospacedDigit(),
                foregroundStyle(theme.text),
              ]}
            >
              {itemCount > 99 ? "99+" : `${itemCount}`}
            </Text>
          ) : null}
        </HStack>
      </Button>
    </Host>
  );
}
