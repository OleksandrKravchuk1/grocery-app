import { useDeliveryStatus } from "@/src/features/order/hooks/useDeliveryStatus";
import type { Order } from "@/src/types/order";

const FINISHED_STATUSES = ["delivered", "completed", "cancelled"];

/** The live status of an order. Finished orders are not polled. */
export function useOrderStatus(order: Order) {
  const savedStatus = order.status ?? "pending";
  const isFinished = FINISHED_STATUSES.includes(savedStatus.toLowerCase());
  const { data: delivery } = useDeliveryStatus(isFinished ? undefined : Number(order.id));

  return delivery?.status ?? savedStatus;
}
