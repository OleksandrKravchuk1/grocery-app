import { palette } from "@/src/constants/colors";
import { useAppTheme } from "@/src/context/ThemeContext";
import { useCart } from "@/src/features/cart/hooks/useCart";
import { useExpandAnimation } from "@/src/hooks/animations/useExpandAnimation";
import { Product } from "@/src/types/product";
import { SymbolView } from "expo-symbols";
import { Pressable, StyleProp, StyleSheet, Text, ViewStyle } from "react-native";
import Animated from "react-native-reanimated";

type AddToCartButtonProps = {
  product: Product;
  style?: StyleProp<ViewStyle>;
};

export function AddToCartButton({ product, style }: AddToCartButtonProps) {
  const { colors: theme } = useAppTheme();
  const { getQuantity, addToCart, updateQuantity, removeFromCart } = useCart();

  const quantity = getQuantity(product);
  const isExpanded = quantity > 0;

  const { controlsAnimatedStyle, fabAnimatedStyle, plusAnimatedStyle } = useExpandAnimation(isExpanded);

  const handleAdd = () => addToCart(product);
  const handleInc = () => updateQuantity(product, quantity + 1);
  const handleDec = () => quantity === 1 ? removeFromCart(product) : updateQuantity(product, quantity - 1);

  return (
    <Animated.View
      style={[styles.fabBase, {
        backgroundColor: theme.accent,
      },
        fabAnimatedStyle,
        style,
      ]}>
      <Animated.View pointerEvents={isExpanded ? "none" : "auto"}
        style={[styles.fabLayerCenter, plusAnimatedStyle]}
      >
        <Pressable style={styles.fabLayerCenter}
          onPress={handleAdd}
          accessibilityRole='button'
          accessibilityLabel={`Add ${product.title} to cart`}
          accessibilityHint='Adds this product to your cart'
        >
          <SymbolView name={{ ios: "plus", android: "add" }} size={20} tintColor={palette.white} />
        </Pressable>
      </Animated.View>

      <Animated.View pointerEvents={isExpanded ? "auto" : "none"}
        style={[styles.fabControlsRow, controlsAnimatedStyle]}
      >
        <Pressable onPress={handleDec}
          hitSlop={10}
          accessibilityRole='button'
          accessibilityLabel={quantity === 1 ? `Remove ${product.title} from cart` : `Decrease ${product.title} quantity`}
          accessibilityHint='Decreases quantity of this item in cart'
        >
          {quantity === 1
            ? <SymbolView name={{ ios: "trash", android: "delete" }} size={18} tintColor={palette.white} />
            : <SymbolView name={{ ios: "minus", android: "remove" }} size={18} tintColor={palette.white} />
          }
        </Pressable>
        <Text style={styles.quantity}
          accessibilityRole='text'
          accessibilityLabel={`Quantity: ${quantity}`}
        >
          {quantity}
        </Text>
        <Pressable onPress={handleInc}
          hitSlop={10}
          accessibilityRole='button'
          accessibilityLabel={`Increase ${product.title} quantity`}
          accessibilityHint='Increases quantity of this item in cart'
        >
          <SymbolView name={{ ios: "plus", android: "add" }} size={18} tintColor={palette.white} />
        </Pressable>
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  fabBase: {
    position: "absolute",
    right: 0,
    bottom: -4,
    height: 38,
    borderRadius: 30,
    justifyContent: "center",
    overflow: "hidden",
    shadowColor: palette.black,
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  fabLayerCenter: {
    ...StyleSheet.absoluteFill,
    alignItems: "center",
    justifyContent: "center",
  },
  fabControlsRow: {
    ...StyleSheet.absoluteFill,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
  },
  quantity: {
    color: palette.white,
    fontWeight: "700",
  },
});
