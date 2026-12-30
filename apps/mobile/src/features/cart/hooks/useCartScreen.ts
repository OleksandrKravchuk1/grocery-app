import { useAuth } from "@/src/features/auth/context/AuthContext";
import { useCart } from "@/src/features/cart/hooks/useCart";
import { getCartSubtotal } from "@/src/features/cart/utils/cartItems";
import { router } from "expo-router";
import { Alert } from "react-native";

export function useCartScreen() {
  const { user } = useAuth();
  const { items, updateQuantity, removeFromCart } = useCart();

  const checkout = () => {
    if (user?.id) {
      router.push("/home/checkout");
      return;
    }

    Alert.alert("Sign In Required", "You need to sign in before proceeding to checkout.", [
      { text: "Cancel", style: "cancel" },
      { text: "Sign In", onPress: () => router.push("/profile") },
    ]);
  };

  return {
    items,
    updateQuantity,
    removeFromCart,
    total: getCartSubtotal(items),
    canCheckout: items.length > 0,
    checkout,
  };
}