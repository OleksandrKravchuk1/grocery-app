import { SectionTitle } from "@/components/ui/SectionTitle";
import { DeliveryRow } from "@/components/ui/row/DeliveryRow";
import { Row } from "@/components/ui/row/Row";
import { palette } from "@/src/constants/colors";
import { useLocation } from "@/context/LocationContext";
import { useAppTheme } from "@/src/context/ThemeContext";
import { useAuth } from "@/src/features/auth/context/AuthContext";
import { useCart } from "@/src/features/cart/context/CartContext";
import { getCartItemCount, getCartSubtotal } from "@/src/features/cart/utilities/cart";
import { createOrder } from "@/src/features/order/api/orders";
import { createPaymentSheet } from "@/src/features/payment/api/stripe";
import { confirmPayment } from "@/src/features/payment/services/confirmPayment";
import { getProfiles } from "@/src/features/profile/api/profiles";
import { Profile } from "@/types/profile";
import { PaymentSheetError, useStripe } from "@stripe/stripe-react-native";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type DeliveryType = 'priority' | 'standard';

const BAG_FEE = 0.25;
const SERVICE_FEE_PERCENT = 0.10;
const DELIVERY_FEES = {
  priority: 5.99,
  standard: 2.99,
};

function confirmNewTotal(total: number) {
  return new Promise<boolean>((resolve) => {
    Alert.alert(
      "Price updated",
      `Some prices have changed. The new total is $${total.toFixed(2)}. Continue?`,
      [
        { text: "Cancel", style: "cancel", onPress: () => resolve(false) },
        { text: "Continue", onPress: () => resolve(true) },
      ],
      { onDismiss: () => resolve(false) },
    );
  });
}

export default function CheckoutScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors: theme } = useAppTheme();
  const { address, coords } = useLocation();
  const { user } = useAuth();
  const { items, clearCart } = useCart();

  const [deliveryType, setDeliveryType] = useState<DeliveryType>('priority');
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [invoiceRequested, setInvoiceRequested] = useState(false);
  const [paymentLoading, setPaymentLoading] = useState(false);

  const { initPaymentSheet, presentPaymentSheet } = useStripe();

  useEffect(() => {
    const loadProfile = async () => {
      if (!user?.id) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const data = await getProfiles();
        setProfile(data);
      } catch (error) {
        console.error('Failed to load profile:', error);
      } finally {
        setLoading(false);
      }
    };

    void loadProfile();
  }, [user?.id]);

  const fullName = profile ? `${profile.first_name} ${profile.last_name}`.trim() : 'User';
  const phone = profile?.phone || 'No phone';

  const subtotal = getCartSubtotal(items);
  const totalItems = getCartItemCount(items);
  const serviceFee = subtotal * SERVICE_FEE_PERCENT;
  const deliveryFee = DELIVERY_FEES[deliveryType];
  const total = subtotal + BAG_FEE + serviceFee + deliveryFee;

  const handlePayment = async () => {
    if (!user?.id) return;
    if (!coords) {
      Alert.alert("Delivery address", "Choose where to deliver your order.", [
        { text: "Cancel", style: "cancel" },
        { text: "Choose", onPress: () => router.push('/(modals)/location-picker') },
      ]);
      return;
    }

    try {
      setPaymentLoading(true);

      // 1. Save the unpaid order. The API calculates the amount to pay.
      const order = await createOrder({
        userId: user.id,
        items: items,
        price: total,
        deliveryType,
        deliveryAddress: { text: address, ...coords },
      });

      const orderTotal = Number(order.total_price);
      if (Math.round(orderTotal * 100) !== Math.round(total * 100)) {
        const accepted = await confirmNewTotal(orderTotal);
        if (!accepted) return;
      }

      const { clientSecret, paymentIntentId } = await createPaymentSheet(order.id);

      // 2. Initialize Payment Sheet
      const { error: initError } = await initPaymentSheet({
        merchantDisplayName: 'Grocery App',
        paymentIntentClientSecret: clientSecret,
        allowsDelayedPaymentMethods: false,
        defaultBillingDetails: {
          name: fullName,
        },
        appearance: {
          colors: {
            primary: theme.accent,
            background: theme.screen,
            componentBackground: theme.card,
            componentBorder: theme.border,
            componentDivider: theme.border,
            primaryText: theme.text,
            secondaryText: theme.muted,
            componentText: theme.text,
            placeholderText: theme.muted,
            icon: theme.text,
          },
          shapes: {
            borderRadius: 12,
          },
          primaryButton: {
            shapes: {
              borderRadius: 10,
            },
            colors: {
              background: theme.accent,
              text: '#FFFFFF',
            },
          },
        },
      });

      if (initError) {
        Alert.alert("Error", initError.message);
        setPaymentLoading(false);
        return;
      }

      // 3. Present Payment Sheet
      const { error: presentError } = await presentPaymentSheet();

      if (presentError) {
        if (presentError.code !== PaymentSheetError.Canceled) {
          Alert.alert("Payment Failed", presentError.message);
        }
      } else {
        const confirmed = await confirmPayment(order.id, paymentIntentId);

        // The money is taken either way, so never offer to pay again.
        clearCart();

        if (!confirmed) {
          Alert.alert(
            "Payment received",
            `We could not confirm order #${order.id} yet. Please do not pay again. If it does not appear in your orders, contact support.`,
          );
          return;
        }

        Alert.alert("Success", "Your order has been placed successfully!", [
          { text: "OK", onPress: () => router.replace("/profile/orders" as any) }
        ]);
      }
    } catch (error: any) {
      Alert.alert("Error", error.response?.data?.message || error.message || "An unexpected error occurred.");
    } finally {
      setPaymentLoading(false);
    }
  };

  if (!user?.id) {
    router.replace("/profile" as any);
    return null;
  }

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor: theme.screen }]}>
        <ActivityIndicator size="large" color={theme.accent} accessibilityLabel="Loading checkout details" />
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.screen }]}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + 56, paddingBottom: insets.bottom + 20 },
      ]}
      showsVerticalScrollIndicator={false}
      accessibilityLabel="Checkout"
      accessibilityHint="Review your details, choose delivery and payment, then continue"
    >
      <SectionTitle title="Details" color={theme.text} />
      <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Row icon="person-outline" label={fullName} color={theme.text} borderColor={theme.border} />
        <Row icon="call-outline" label={phone} color={theme.text} />
      </View>

      <SectionTitle title="Address" color={theme.text} />
      <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Row
          icon="location-outline"
          label={coords ? "Selected Address" : "Delivery Address"}
          subtitle={coords ? address : "Tap to select delivery address"}
          color={theme.text}
          onPress={() => router.push('/(modals)/location-picker')}
        />
      </View>

      <SectionTitle title="Have coupon?" color={theme.text} />
      <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Row icon="pricetag-outline" label="Apply Coupon" color={theme.text} />
      </View>

      <SectionTitle title="Delivery" color={theme.text} />
      <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <DeliveryRow
          icon="receipt-outline"
          label="Priority (10 - 20 mins)"
          selected={deliveryType === "priority"}
          onPress={() => setDeliveryType("priority")}
          color={theme.text}
          borderColor={theme.border}
          accent={theme.accent}
        />
        <DeliveryRow
          icon="bicycle-outline"
          label="Standard (30 - 45 mins)"
          selected={deliveryType === "standard"}
          onPress={() => setDeliveryType("standard")}
          color={theme.text}
          borderColor={theme.border}
          accent={theme.accent}
        />
        <Row icon="time-outline" label="Schedule" color={theme.text} />
      </View>

      <SectionTitle title={`Order Summary (${totalItems} items)`} color={theme.text} />
      <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <View style={styles.summaryRow}>
          <Text style={[styles.summaryLabel, { color: theme.muted }]}>Subtotal</Text>
          <Text style={[styles.summaryValue, { color: theme.text }]}>${subtotal.toFixed(2)}</Text>
        </View>

        <View style={[styles.summaryRow, { borderTopColor: theme.border, borderTopWidth: 1 }]}>
          <Text style={[styles.summaryLabel, { color: theme.muted }]}>Bag fee</Text>
          <Text style={[styles.summaryValue, { color: theme.text }]}>${BAG_FEE.toFixed(2)}</Text>
        </View>

        <View style={styles.summaryRow}>
          <Text style={[styles.summaryLabel, { color: theme.muted }]}>Service fee</Text>
          <Text style={[styles.summaryValue, { color: theme.text }]}>${serviceFee.toFixed(2)}</Text>
        </View>

        <View style={styles.summaryRow}>
          <Text style={[styles.summaryLabel, { color: theme.muted }]}>Delivery</Text>
          <Text style={[styles.summaryValue, { color: theme.text }]}>${deliveryFee.toFixed(2)}</Text>
        </View>

        <View style={[styles.summaryRow, { borderTopColor: theme.border, borderTopWidth: 1 }]}>
          <Text style={[styles.summaryLabel, { color: theme.text, fontWeight: '600' }]}>Total</Text>
          <Text style={[styles.summaryTotal, { color: theme.accent }]}>${total.toFixed(2)}</Text>
        </View>
      </View>

      {/* REQUEST INVOICE */}
      <View style={[styles.invoiceRow, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={[styles.invoiceLabel, { color: theme.text }]}>Request an invoice</Text>
        <Switch
          value={invoiceRequested}
          onValueChange={setInvoiceRequested}
          trackColor={{ false: theme.border, true: theme.accent }}
          thumbColor={invoiceRequested ? palette.white : palette.white}
          accessibilityRole="switch"
          accessibilityLabel="Request an invoice"
          accessibilityHint="Toggles whether you want an invoice for this order"
        />
      </View>

      <Pressable
        style={[styles.placeOrderButton, { backgroundColor: theme.accent }, paymentLoading && { opacity: 0.7 }]}
        onPress={handlePayment}
        disabled={paymentLoading}
        accessibilityRole="button"
        accessibilityLabel="Continue to payment"
        accessibilityHint="Opens the payment screen to complete your order"
      >
        {paymentLoading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text style={styles.placeOrderText}>Pay ${total.toFixed(2)}</Text>
        )}
      </Pressable>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
  },
  card: {
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 16,
    overflow: "hidden",
  },
  placeOrderButton: {
    minHeight: 52,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
  },
  placeOrderText: {
    color: palette.white,
    fontSize: 18,
    fontWeight: "700",
  },
  summaryRow: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: 16,
    fontWeight: '400',
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: '500',
  },
  summaryTotal: {
    fontSize: 18,
    fontWeight: '700',
  },
  invoiceRow: {
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  invoiceLabel: {
    fontSize: 16,
    fontWeight: '500',
  },
});