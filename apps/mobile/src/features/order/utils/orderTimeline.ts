import { STEPS } from "@/src/features/order/constants/order";

export type TimelineStepState = "past" | "current" | "future" | "cancelled";

export type TimelineStep = {
  id: string;
  label: string;
  hint?: string;
  state: TimelineStepState;
};

const STEP_HINTS: Record<string, string> = {
  pending: "In progress",
  processing: "Restaurant is preparing your order",
  shipped: "Courier is arriving soon",
  delivered: "Order delivered successfully",
};

/** The steps of an order with their progress. The step of a cancelled order is unknown, so the first one says it. */
export function getTimelineSteps(orderStatus: string): TimelineStep[] {
  const status = orderStatus.toLowerCase();
  const isCancelled = status === "cancelled";
  const currentIndex = Math.max(0, STEPS.findIndex((step) => step.aliases.includes(status)));

  return STEPS.map(({ id, label }, index) => {
    if (index < currentIndex) return { id, label, state: "past" };
    if (index > currentIndex) return { id, label, state: "future" };
    if (isCancelled) return { id, label: "Cancelled", state: "cancelled" };
    return { id, label, hint: STEP_HINTS[id], state: "current" };
  });
}
