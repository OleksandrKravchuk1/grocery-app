import { useAppTheme } from "@/src/context/ThemeContext";
import { useCart } from "@/src/features/cart/hooks/useCart";
import { formatPrice } from "@/src/features/checkout/utils/checkout";
import { getPaymentSheetAppearance } from "@/src/features/checkout/utils/paymentSheetAppearance";
import { createOrder } from "@/src/features/order/api/orders";
import { createPaymentSheet } from "@/src/features/payment/api/stripe";
import { confirmPayment } from "@/src/features/payment/services/confirmPayment";
import { PaymentSheetError, useStripe } from "@stripe/stripe-react-native";
import { useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { router } from "expo-router";
import { useState } from "react";
import { Alert } from "react-native";

type NewOrder = Parameters<typeof createOrder>[0];

function confirmNewTotal(total: number) {
  return new Promise<boolean>((resolve) => {
    Alert.alert(
      "Price updated",
      `Some prices have changed. The new total is ${formatPrice(total)}. Continue?`,
      [
        { text: "Cancel", style: "cancel", onPress: () => resolve(false) },
        { text: "Continue", onPress: () => resolve(true) },
      ],
      { onDismiss: () => resolve(false) },
    );
  });
}

export function useOrderPayment() {
  const { colors: theme } = useAppTheme();
  const { clearCart } = useCart();
  const { initPaymentSheet, presentPaymentSheet } = useStripe();
  const queryClient = useQueryClient();
  const [isPaying, setIsPaying] = useState(false);

  const payOrder = async (newOrder: NewOrder, customerName: string) => {
    // 1. Save the unpaid order. The API calculates the amount to pay.
    const order = await createOrder(newOrder);

    const orderTotal = Number(order.total_price);
    if (Math.round(orderTotal * 100) !== Math.round(newOrder.price * 100)) {
      const accepted = await confirmNewTotal(orderTotal);
      if (!accepted) return;
    }

    const { clientSecret, paymentIntentId } = await createPaymentSheet(order.id);

    // 2. Prepare the payment sheet.
    const { error: initError } = await initPaymentSheet({
      merchantDisplayName: "Grocery App",
      paymentIntentClientSecret: clientSecret,
      allowsDelayedPaymentMethods: false,
      defaultBillingDetails: { name: customerName || undefined },
      appearance: getPaymentSheetAppearance(theme),
    });

    if (initError) {
      Alert.alert("Error", initError.message);
      return;
    }

    // 3. Take the payment.
    const { error: presentError } = await presentPaymentSheet();

    if (presentError) {
      if (presentError.code !== PaymentSheetError.Canceled) {
        Alert.alert("Payment Failed", presentError.message);
      }
      return;
    }

    const confirmed = await confirmPayment(order.id, paymentIntentId);

    // The money is taken either way, so never offer to pay again.
    clearCart();
    void queryClient.invalidateQueries({ queryKey: ["orders"] });

    if (!confirmed) {
      Alert.alert(
        "Payment received",
        `We could not confirm order #${order.id} yet. Please do not pay again. If it does not appear in your orders, contact support.`,
      );
      return;
    }

    Alert.alert("Success", "Your order has been placed successfully!", [
      { text: "OK", onPress: () => router.replace("/profile/orders") },
    ]);
  };

  const pay = async (newOrder: NewOrder, customerName: string) => {
    setIsPaying(true);
    try {
      await payOrder(newOrder, customerName);
    } catch (error) {
      const apiMessage = isAxiosError(error) ? error.response?.data?.message : undefined;
      const message = error instanceof Error ? error.message : undefined;
      Alert.alert("Error", apiMessage || message || "An unexpected error occurred.");
    } finally {
      setIsPaying(false);
    }
  };

  return { pay, isPaying };
}
