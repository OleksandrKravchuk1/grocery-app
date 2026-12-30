import { LoadingView } from "@/src/components/feedback/LoadingView";
import { useAppTheme } from "@/src/context/ThemeContext";
import { DELIVERY_OPTIONS } from "@/src/features/checkout/constants/checkoutConstants";
import { useCheckout } from "@/src/features/checkout/hooks/useCheckout";
import { CheckoutAddress } from "@/src/features/checkout/ui/components/CheckoutAddress.ios";
import { CheckoutPayBar } from "@/src/features/checkout/ui/components/CheckoutPayBar.ios";
import { CheckoutSummary } from "@/src/features/checkout/ui/components/CheckoutSummary.ios";
import { useInsets } from "@/src/hooks/useInsets";
import { Form, Host, LabeledContent, Picker, Section, Text } from "@expo/ui/swift-ui";
import { labelsHidden, pickerStyle, scrollDismissesKeyboard, tag } from "@expo/ui/swift-ui/modifiers";
import { Redirect } from "expo-router";
import { StyleSheet, View } from "react-native";

export function CheckoutView() {
  const { colors: theme, isDark } = useAppTheme();
  const { tabBarInset } = useInsets();
  const checkout = useCheckout();

  if (!checkout.isSignedIn) return <Redirect href="/profile" />;
  if (checkout.isLoading) return <LoadingView accessibilityLabel="Loading checkout details" />;

  return (
    <View style={[styles.container, { backgroundColor: theme.screen, paddingBottom: tabBarInset }]}>
      <Host style={styles.form} colorScheme={isDark ? "dark" : "light"} seedColor={theme.accent}>
        <Form modifiers={[scrollDismissesKeyboard("interactively")]}>
          <Section title="Details">
            <LabeledContent label="Name">
              <Text>{checkout.name}</Text>
            </LabeledContent>
            <LabeledContent label="Phone">
              <Text>{checkout.phone}</Text>
            </LabeledContent>
          </Section>

          <CheckoutAddress
            address={checkout.address}
            details={checkout.addressDetails}
            onChoose={checkout.chooseAddress}
            onDetailsChange={checkout.setAddressDetails}
          />

          <Section title="Delivery">
            <Picker
              label="Delivery"
              selection={checkout.deliveryType}
              onSelectionChange={checkout.setDeliveryType}
              modifiers={[pickerStyle("inline"), labelsHidden()]}
            >
              {DELIVERY_OPTIONS.map(({ value, label }) => (
                <Text key={value} modifiers={[tag(value)]}>
                  {label}
                </Text>
              ))}
            </Picker>
          </Section>

          <CheckoutSummary itemCount={checkout.itemCount} totals={checkout.totals} />
        </Form>
      </Host>

      {/* Outside the form, so that the total and the button stay on the screen. */}
      <CheckoutPayBar
        total={checkout.totals.total}
        isPaying={checkout.isPaying}
        canPay={checkout.canPay}
        onPay={checkout.placeOrder}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  form: {
    flex: 1,
  },
});
