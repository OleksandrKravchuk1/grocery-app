import {
  BAG_FEE,
  DELIVERY_FEES,
  MAX_ADDRESS_DETAILS_LENGTH,
  SERVICE_FEE_PERCENT,
} from "@/src/features/checkout/constants/checkoutConstants";
import type { CheckoutTotals, DeliveryType } from "@/src/features/checkout/types/checkoutTypes";

export function getCheckoutTotals(subtotal: number, deliveryType: DeliveryType): CheckoutTotals {
  const serviceFee = subtotal * SERVICE_FEE_PERCENT;
  const deliveryFee = DELIVERY_FEES[deliveryType];

  return {
    subtotal,
    bagFee: BAG_FEE,
    serviceFee,
    deliveryFee,
    total: subtotal + BAG_FEE + serviceFee + deliveryFee,
  };
}

export function formatPrice(value: number) {
  return `$${value.toFixed(2)}`;
}

export function toDeliveryText(address: string, details: string) {
  return [address, details.trim().slice(0, MAX_ADDRESS_DETAILS_LENGTH)].filter(Boolean).join(", ");
}
