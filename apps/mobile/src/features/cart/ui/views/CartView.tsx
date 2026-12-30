import { palette } from "@/src/constants/colors";
import { usePressAnimation } from "@/src/hooks/animations/usePressAnimation";
import { useAppTheme } from "@/src/context/ThemeContext";
import { useInsets } from "@/src/hooks/useInsets";
import { useCartScreen } from "@/src/features/cart/hooks/useCartScreen";
import { CartItemRow } from "@/src/features/cart/ui/components/CartItemRow";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import Animated from "react-native-reanimated";

export function CartView() {
  const { top, tabBarInset } = useInsets();
  const { colors: theme } = useAppTheme();
  const { items, updateQuantity, removeFromCart, total, canCheckout, checkout } = useCartScreen();
  const { onPressIn, onPressOut, animatedStyle } = usePressAnimation({});

  return (
    <View style={[styles.container, { backgroundColor: theme.screen, paddingBottom: tabBarInset }]}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.key}
        contentContainerStyle={[styles.listContent, { paddingTop: top + 56 }]}
        style={styles.list}
        accessibilityRole="list"
        accessibilityLabel="Cart items"
        accessibilityHint="Browse the products in your cart"
        renderItem={({ item }) => (
          <CartItemRow
            item={item}
            onQuantityChange={(quantity) => updateQuantity(item.product, quantity)}
            onRemove={() => removeFromCart(item.product)}
          />
        )}
        ListEmptyComponent={
          <Text style={[styles.emptyText, { color: theme.muted }]}
            accessibilityRole="text">
            Your cart is empty.
          </Text>
        }
      />
      <View style={styles.summaryRow}>
        <Text style={[styles.summaryLabel, { color: theme.text }]}>
          Total
        </Text>
        <Text style={[styles.summaryValue, { color: theme.text }]}>
          ${total.toFixed(2)}
        </Text>
      </View>
      <View style={[styles.separator, { borderColor: theme.border }]}></View>
      <Animated.View style={[animatedStyle]}>
        <Pressable
          style={[styles.button, !canCheckout && styles.buttonDisabled, { backgroundColor: theme.accent }]}
          onPress={checkout}
          onPressIn={onPressIn}
          onPressOut={onPressOut}
          disabled={!canCheckout}
          accessibilityRole="button"
          accessibilityLabel="Go to checkout"
          accessibilityHint="Opens the checkout screen to review your order"
          accessibilityState={{ disabled: !canCheckout }}
        >
          <Text style={styles.buttonText}>Go to checkout</Text>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
    width: '100%',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 24,
    fontSize: 16,
  },
  button: {
    margin: 16,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: palette.green,
    alignItems: "center",
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: palette.white,
    fontSize: 16,
    fontWeight: "700",
  },
  summaryRow: {
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  summaryLabel: {
    fontSize: 16,
    fontWeight: "600",
  },
  summaryValue: {
    fontSize: 18,
    fontWeight: "700",
  },
  separator: {
    borderColor: palette.grey100,
    borderWidth: 1
  },
});