export type DeliveryType = "priority" | "standard";

export type CheckoutTotals = {
  subtotal: number;
  bagFee: number;
  serviceFee: number;
  deliveryFee: number;
  total: number;
};
