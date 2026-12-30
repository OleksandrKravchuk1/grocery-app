import { useAppTheme } from "@/src/context/ThemeContext";
import { useCartScreen } from "@/src/features/cart/hooks/useCartScreen";
import { CartEmpty } from "@/src/features/cart/ui/components/CartEmpty.ios";
import { CartItemRow } from "@/src/features/cart/ui/components/CartItemRow";
import { useInsets } from "@/src/hooks/useInsets";
import { Button, Host, LabeledContent, List, Text, VStack } from "@expo/ui/swift-ui";
import {
  bold,
  buttonStyle,
  controlSize,
  font,
  foregroundStyle,
  frame,
  monospacedDigit,
  padding,
} from "@expo/ui/swift-ui/modifiers";
import { StyleSheet, View } from "react-native";

export function CartView() {
  const { colors: theme, isDark } = useAppTheme();
  const { tabBarInset } = useInsets();
  const { items, updateQuantity, removeFromCart, total, checkout } = useCartScreen();
  const colorScheme = isDark ? "dark" : "light";

  if (items.length === 0) return <CartEmpty />;

  return (
    <View style={[styles.container, { backgroundColor: theme.screen, paddingBottom: tabBarInset }]}>
      <Host style={styles.list} colorScheme={colorScheme} seedColor={theme.accent}>
        <List>
          {items.map((item) => (
            <CartItemRow
              key={item.key}
              item={item}
              onQuantityChange={(quantity) => updateQuantity(item.product, quantity)}
              onRemove={() => removeFromCart(item.product)}
            />
          ))}
        </List>
      </Host>

      {/* Outside the list, so that the total and the button stay on the screen. */}
      <Host matchContents={{ vertical: true }} colorScheme={colorScheme} seedColor={theme.accent}>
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
              {`$${total.toFixed(2)}`}
            </Text>
          </LabeledContent>
          <Button
            onPress={checkout}
            modifiers={[buttonStyle("borderedProminent"), controlSize("large")]}
          >
            <Text modifiers={[bold(), frame({ maxWidth: Infinity })]}>Go to checkout</Text>
          </Button>
        </VStack>
      </Host>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
    flex: 1,
  },
});
