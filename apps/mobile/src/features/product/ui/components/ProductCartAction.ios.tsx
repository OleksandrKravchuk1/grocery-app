import { useAppTheme } from "@/src/context/ThemeContext";
import { useCartQuantity } from "@/src/features/cart/hooks/useCartQuantity";
import type { ProductCartActionProps } from "@/src/features/product/types/productTypes";
import { GLASS_BUTTON_STYLE, GLASS_PROMINENT_BUTTON_STYLE } from "@/src/lib/glassButton";
import { Button, Host, HStack, Image, Text } from "@expo/ui/swift-ui";
import {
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

export function ProductCartAction({ product }: ProductCartActionProps) {
  const { colors: theme, isDark } = useAppTheme();
  const { quantity, add, increase, decrease } = useCartQuantity(product);

  return (
    <Host
      matchContents={{ vertical: true }}
      colorScheme={isDark ? "dark" : "light"}
      seedColor={theme.accent}
    >
      {/* One height for both states, so that the screen does not move after the first tap. */}
      <HStack spacing={12} modifiers={[controlSize("large"), frame({ minHeight: 56 })]}>
        {quantity === 0 ? (
          <Button
            onPress={add}
            modifiers={[buttonStyle(GLASS_PROMINENT_BUTTON_STYLE), buttonBorderShape("capsule")]}
          >
            <HStack spacing={8} modifiers={[frame({ maxWidth: Infinity, minHeight: 24 })]}>
              <Image systemName="cart.badge.plus" size={20} />
              <Text modifiers={[bold()]}>Add to Cart</Text>
            </HStack>
          </Button>
        ) : (
          <>
            <Button
              onPress={decrease}
              modifiers={[
                buttonStyle(GLASS_BUTTON_STYLE),
                buttonBorderShape("circle"),
                accessibilityLabel(quantity === 1 ? "Remove from cart" : "Decrease quantity"),
              ]}
            >
              <Image
                systemName={quantity === 1 ? "trash" : "minus"}
                size={18}
                color={quantity === 1 ? theme.danger : theme.text}
                modifiers={[frame({ width: 24, height: 24 })]}
              />
            </Button>
            <Text
              modifiers={[
                font({ textStyle: "title2" }),
                bold(),
                monospacedDigit(),
                foregroundStyle(theme.text),
                frame({ maxWidth: Infinity }),
                accessibilityLabel(`Quantity: ${quantity}`),
              ]}
            >
              {`${quantity}`}
            </Text>
            <Button
              onPress={increase}
              modifiers={[
                buttonStyle(GLASS_BUTTON_STYLE),
                buttonBorderShape("circle"),
                accessibilityLabel("Increase quantity"),
              ]}
            >
              <Image
                systemName="plus"
                size={18}
                color={theme.text}
                modifiers={[frame({ width: 24, height: 24 })]}
              />
            </Button>
          </>
        )}
      </HStack>
    </Host>
  );
}
