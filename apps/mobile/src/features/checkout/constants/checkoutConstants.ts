import type { DeliveryType } from "@/src/features/checkout/types/checkoutTypes";

// The API charges by its own copy of these values, in orders/order-pricing.ts.
export const BAG_FEE = 0.25;
export const SERVICE_FEE_PERCENT = 0.1;
export const DELIVERY_FEES: Record<DeliveryType, number> = {
  priority: 5.99,
  standard: 2.99,
};

export const DELIVERY_OPTIONS: { value: DeliveryType; label: string }[] = [
  { value: "priority", label: "Priority (10 - 20 mins)" },
  { value: "standard", label: "Standard (30 - 45 mins)" },
];

export const MAX_ADDRESS_DETAILS_LENGTH = 100;
