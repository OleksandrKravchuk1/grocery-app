import { Prisma } from '@prisma/client';

export const DELIVERY_TYPES = ['priority', 'standard'] as const;
export type DeliveryType = (typeof DELIVERY_TYPES)[number];

const BAG_FEE = '0.25';
const SERVICE_FEE_RATE = '0.10';
const DELIVERY_FEES: Record<DeliveryType, string> = {
  priority: '5.99',
  standard: '2.99',
};

export function calculateOrderTotal(
  items: { price: Prisma.Decimal; quantity: number }[],
  deliveryType?: DeliveryType,
): Prisma.Decimal {
  const subtotal = items.reduce(
    (sum, item) => sum.plus(item.price.times(item.quantity)),
    new Prisma.Decimal(0),
  );

  const total = deliveryType
    ? subtotal
        .plus(subtotal.times(SERVICE_FEE_RATE))
        .plus(BAG_FEE)
        .plus(DELIVERY_FEES[deliveryType])
    : subtotal;

  return total.toDecimalPlaces(2, Prisma.Decimal.ROUND_HALF_UP);
}
