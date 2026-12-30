import type { PaymentOptionsProps } from "@/src/features/payment/types/paymentTypes";
import { Section, Toggle } from "@expo/ui/swift-ui";

// Google Pay is only on Android: it does not work in iPhone apps.
export function PaymentOptions({ preferences, onChange }: PaymentOptionsProps) {
  return (
    <Section title="Other payment methods">
      <Toggle
        label="Apple Pay"
        systemImage="applelogo"
        isOn={preferences.useApplePay}
        onIsOnChange={(value) => onChange({ useApplePay: value })}
      />
      <Toggle
        label="Cash on Delivery"
        systemImage="banknote"
        isOn={preferences.useCashOnDelivery}
        onIsOnChange={(value) => onChange({ useCashOnDelivery: value })}
      />
    </Section>
  );
}
