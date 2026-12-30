import { useAppTheme } from "@/src/context/ThemeContext";
import { useCartQuantity } from "@/src/features/cart/hooks/useCartQuantity";
import type { ProductCartActionProps } from "@/src/features/product/types/productTypes";
import { SymbolView } from "expo-symbols";
import { Pressable, StyleSheet, Text, View } from "react-native";

export function ProductCartAction({ product }: ProductCartActionProps) {
  const { colors: theme } = useAppTheme();
  const { quantity, add, increase, decrease } = useCartQuantity(product);

  if (quantity === 0) {
    return (
      <Pressable
        style={[styles.primaryButton, { backgroundColor: theme.text }]}
        onPress={add}
        accessibilityRole="button"
        accessibilityLabel="Add to Cart"
      >
        <SymbolView
          name={{ ios: "bag", android: "shopping_bag" }}
          size={20}
          tintColor={theme.cardContainer}
        />
        <Text style={[styles.primaryButtonText, { color: theme.cardContainer }]}>Add to Cart</Text>
      </Pressable>
    );
  }

  return (
    <View style={[styles.quantityContainer, { borderColor: theme.border }]}>
      <Pressable
        style={styles.quantityButton}
        onPress={decrease}
        accessibilityRole="button"
        accessibilityLabel={quantity === 1 ? "Remove from cart" : "Decrease quantity"}
      >
        <SymbolView
          name={quantity === 1 ? { ios: "trash", android: "delete" } : { ios: "minus", android: "remove" }}
          size={22}
          tintColor={theme.text}
        />
      </Pressable>
      <Text style={[styles.quantity, { color: theme.text }]}>{quantity}</Text>
      <Pressable
        style={styles.quantityButton}
        onPress={increase}
        accessibilityRole="button"
        accessibilityLabel="Increase quantity"
      >
        <SymbolView name={{ ios: "plus", android: "add" }} size={22} tintColor={theme.text} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  primaryButton: {
    flexDirection: "row",
    height: 56,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  primaryButtonText: {
    fontSize: 18,
    fontWeight: "700",
  },
  quantityContainer: {
    flexDirection: "row",
    height: 56,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    paddingHorizontal: 16,
  },
  quantityButton: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  quantity: {
    fontSize: 20,
    fontWeight: "700",
  },
});
