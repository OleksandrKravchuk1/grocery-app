import type { CheckoutTotals } from "@/src/features/checkout/types/checkoutTypes";
import { formatPrice } from "@/src/features/checkout/utils/checkout";
import { formatItemCount } from "@/src/features/order/utils/orders";
import { LabeledContent, Section, Text } from "@expo/ui/swift-ui";
import { monospacedDigit } from "@expo/ui/swift-ui/modifiers";

type Props = {
  itemCount: number;
  totals: CheckoutTotals;
};

export function CheckoutSummary({ itemCount, totals }: Props) {
  const rows = [
    { label: "Subtotal", value: totals.subtotal },
    { label: "Bag fee", value: totals.bagFee },
    { label: "Service fee", value: totals.serviceFee },
    { label: "Delivery", value: totals.deliveryFee },
  ];

  return (
    <Section title={`Order Summary (${formatItemCount(itemCount)})`}>
      {rows.map(({ label, value }) => (
        <LabeledContent key={label} label={label}>
          <Text modifiers={[monospacedDigit()]}>{formatPrice(value)}</Text>
        </LabeledContent>
      ))}
    </Section>
  );
}
