import { SectionTitle } from "@/src/components/ui/SectionTitle";
import { DeliveryRow } from "@/src/components/ui/row/DeliveryRow";
import { Row } from "@/src/components/ui/row/Row";
import { palette } from "@/src/constants/colors";
import { useAppTheme } from "@/src/context/ThemeContext";
import {
  DELIVERY_OPTIONS,
  MAX_ADDRESS_DETAILS_LENGTH,
} from "@/src/features/checkout/constants/checkoutConstants";
import { useCheckout } from "@/src/features/checkout/hooks/useCheckout";
import type { DeliveryType } from "@/src/features/checkout/types/checkoutTypes";
import { formatPrice } from "@/src/features/checkout/utils/checkout";
import { formatItemCount } from "@/src/features/order/utils/orders";
import { Redirect } from "expo-router";
import { type ComponentProps, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const DELIVERY_ICONS: Record<DeliveryType, ComponentProps<typeof DeliveryRow>["icon"]> = {
  priority: "receipt-outline",
  standard: "bicycle-outline",
};

export function CheckoutView() {
  const insets = useSafeAreaInsets();
  const { colors: theme } = useAppTheme();
  const {
    isSignedIn,
    isLoading,
    name,
    phone,
    address,
    chooseAddress,
    addressDetails,
    setAddressDetails,
    deliveryType,
    setDeliveryType,
    itemCount,
    totals,
    placeOrder,
    isPaying,
    canPay,
  } = useCheckout();
  const [invoiceRequested, setInvoiceRequested] = useState(false);

  if (!isSignedIn) return <Redirect href="/profile" />;

  if (isLoading) {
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
        <Row icon="person-outline" label={name} color={theme.text} borderColor={theme.border} />
        <Row icon="call-outline" label={phone} color={theme.text} />
      </View>

      <SectionTitle title="Address" color={theme.text} />
      <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Row
          icon="location-outline"
          label={address ? "Selected Address" : "Delivery Address"}
          subtitle={address ?? "Tap to select delivery address"}
          color={theme.text}
          borderColor={address ? theme.border : undefined}
          onPress={chooseAddress}
        />
        {address ? (
          <TextInput
            style={[styles.detailsInput, { color: theme.text }]}
            value={addressDetails}
            onChangeText={setAddressDetails}
            placeholder="Apartment, entrance, floor"
            placeholderTextColor={theme.muted}
            maxLength={MAX_ADDRESS_DETAILS_LENGTH}
            accessibilityLabel="Apartment, entrance, floor"
          />
        ) : null}
      </View>

      <SectionTitle title="Have coupon?" color={theme.text} />
      <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Row icon="pricetag-outline" label="Apply Coupon" color={theme.text} />
      </View>

      <SectionTitle title="Delivery" color={theme.text} />
      <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
        {DELIVERY_OPTIONS.map(({ value, label }) => (
          <DeliveryRow
            key={value}
            icon={DELIVERY_ICONS[value]}
            label={label}
            selected={deliveryType === value}
            onPress={() => setDeliveryType(value)}
            color={theme.text}
            borderColor={theme.border}
            accent={theme.accent}
          />
        ))}
        <Row icon="time-outline" label="Schedule" color={theme.text} />
      </View>

      <SectionTitle title={`Order Summary (${formatItemCount(itemCount)})`} color={theme.text} />
      <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <View style={styles.summaryRow}>
          <Text style={[styles.summaryLabel, { color: theme.muted }]}>Subtotal</Text>
          <Text style={[styles.summaryValue, { color: theme.text }]}>{formatPrice(totals.subtotal)}</Text>
        </View>

        <View style={[styles.summaryRow, { borderTopColor: theme.border, borderTopWidth: 1 }]}>
          <Text style={[styles.summaryLabel, { color: theme.muted }]}>Bag fee</Text>
          <Text style={[styles.summaryValue, { color: theme.text }]}>{formatPrice(totals.bagFee)}</Text>
        </View>

        <View style={styles.summaryRow}>
          <Text style={[styles.summaryLabel, { color: theme.muted }]}>Service fee</Text>
          <Text style={[styles.summaryValue, { color: theme.text }]}>{formatPrice(totals.serviceFee)}</Text>
        </View>

        <View style={styles.summaryRow}>
          <Text style={[styles.summaryLabel, { color: theme.muted }]}>Delivery</Text>
          <Text style={[styles.summaryValue, { color: theme.text }]}>{formatPrice(totals.deliveryFee)}</Text>
        </View>

        <View style={[styles.summaryRow, { borderTopColor: theme.border, borderTopWidth: 1 }]}>
          <Text style={[styles.summaryLabel, { color: theme.text, fontWeight: '600' }]}>Total</Text>
          <Text style={[styles.summaryTotal, { color: theme.accent }]}>{formatPrice(totals.total)}</Text>
        </View>
      </View>

      {/* REQUEST INVOICE */}
      <View style={[styles.invoiceRow, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={[styles.invoiceLabel, { color: theme.text }]}>Request an invoice</Text>
        <Switch
          value={invoiceRequested}
          onValueChange={setInvoiceRequested}
          trackColor={{ false: theme.border, true: theme.accent }}
          thumbColor={palette.white}
          accessibilityRole="switch"
          accessibilityLabel="Request an invoice"
          accessibilityHint="Toggles whether you want an invoice for this order"
        />
      </View>

      <Pressable
        style={[styles.placeOrderButton, { backgroundColor: theme.accent }, !canPay && { opacity: 0.7 }]}
        onPress={placeOrder}
        disabled={!canPay}
        accessibilityRole="button"
        accessibilityLabel="Continue to payment"
        accessibilityHint="Opens the payment screen to complete your order"
      >
        {isPaying ? (
          <ActivityIndicator color={palette.white} />
        ) : (
          <Text style={styles.placeOrderText}>Pay {formatPrice(totals.total)}</Text>
        )}
      </Pressable>
    </ScrollView>
  );
}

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
  detailsInput: {
    minHeight: 56,
    paddingHorizontal: 14,
    fontSize: 18,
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
