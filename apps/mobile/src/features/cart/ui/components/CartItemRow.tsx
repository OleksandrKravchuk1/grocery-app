import { useAppTheme } from "@/src/context/ThemeContext";
import type { CartItemRowProps } from "@/src/features/cart/types/cartTypes";
import { Feather } from "@expo/vector-icons";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export function CartItemRow({ item, onQuantityChange, onRemove }: CartItemRowProps) {
  const { colors: theme } = useAppTheme();
  const { product, quantity } = item;
  const { title, image } = product;

  return (
    <View style={[styles.card, { backgroundColor: theme.imageContainer }]}>
      <View style={[styles.leftSection, { backgroundColor: theme.thumbnailBg }]}>
        <Image source={{ uri: image }} style={styles.image} resizeMode="contain" accessible={false} />
      </View>

      <View style={styles.contentContainer}>
        <Text numberOfLines={1} style={[styles.title, { color: theme.text }]}>
          {quantity} {title}
        </Text>
        <Text style={[styles.price, { color: theme.text }]}>${(product.price * quantity).toFixed(2)}</Text>
      </View>

      <View style={[styles.controls, {
        backgroundColor: theme.controlBg,
        borderColor: theme.controlBorder
      }]}>
        <Pressable hitSlop={8}
          onPress={quantity === 1 ? onRemove : () => onQuantityChange(quantity - 1)}
          style={styles.iconButton}
          accessibilityRole="button"
          accessibilityLabel={quantity === 1 ? `Remove ${title} from cart` : `Decrease ${title} quantity`}
          accessibilityHint={quantity === 1 ? "Removes this item from your cart" : "Decreases quantity of this item in your cart"}
        >
          <Feather name={quantity === 1 ? "trash-2" : "minus"}
            size={18}
            color={theme.text}
            accessible={false}
          />
        </Pressable>
        <Text style={[styles.quantityText, { color: theme.text }]}
          accessibilityRole="text"
          accessibilityLabel={`Quantity: ${quantity}`}
        >
          {quantity}
        </Text>
        <Pressable hitSlop={8}
          onPress={() => onQuantityChange(quantity + 1)}
          style={styles.iconButton}
          accessibilityRole="button"
          accessibilityLabel={`Increase ${title} quantity`}
          accessibilityHint="Increases quantity of this item in your cart"
        >
          <Feather name="plus" size={20} color={theme.text} accessible={false} />
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderRadius: 14,
    overflow: 'hidden',
    minHeight: 120,
  },
  leftSection: {
    width: 120,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: 90,
    height: 90,
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 16,
    justifyContent: 'center',
    gap: 8,
  },
  title: {
    fontSize: 34 / 2,
    fontWeight: '700',
  },
  price: {
    fontSize: 32 / 2,
    fontWeight: '700',
  },
  controls: {
    alignSelf: 'center',
    marginRight: 12,
    height: 40,
    minWidth: 110,
    borderRadius: 999,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: StyleSheet.hairlineWidth,
  },
  iconButton: {
    width: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityText: {
    fontSize: 24 / 2,
    fontWeight: '700',
    minWidth: 16,
    textAlign: 'center',
  },
});
