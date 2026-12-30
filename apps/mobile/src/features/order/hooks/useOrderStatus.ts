import { useDeliveryStatus } from "@/src/features/order/hooks/useDeliveryStatus";
import { isFinishedStatus } from "@/src/features/order/utils/orders";
import type { Order } from "@/src/types/order";

/** The live status of an order. Finished orders are not polled. */
export function useOrderStatus(order: Order | undefined) {
  const savedStatus = order?.status ?? "pending";
  const isPolled = !!order && !isFinishedStatus(savedStatus);
  const { data: delivery } = useDeliveryStatus(isPolled ? Number(order.id) : undefined);

  return delivery?.status ?? savedStatus;
}
