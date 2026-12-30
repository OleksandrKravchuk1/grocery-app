import { useCart } from "@/src/features/cart/hooks/useCart";
import type { Product } from "@/src/types/product";

/** The quantity of one product in the cart. Going below 1 takes the product out of the cart. */
export function useCartQuantity(product: Product) {
  const { getQuantity, addToCart, updateQuantity, removeFromCart } = useCart();
  const quantity = getQuantity(product);

  return {
    quantity,
    add: () => addToCart(product),
    increase: () => updateQuantity(product, quantity + 1),
    decrease: () => (quantity === 1 ? removeFromCart(product) : updateQuantity(product, quantity - 1)),
  };
}
