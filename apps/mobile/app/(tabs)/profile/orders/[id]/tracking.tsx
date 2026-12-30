import { OrderTrackingView } from "@/src/features/order/ui/views/OrderTrackingView";
import { useLocalSearchParams } from "expo-router";

export default function OrderTrackingRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return <OrderTrackingView id={id} />;
}
