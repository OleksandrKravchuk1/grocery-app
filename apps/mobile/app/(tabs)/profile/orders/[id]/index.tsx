import { OrderDetailsView } from "@/src/features/order/ui/views/OrderDetailsView";
import { useLocalSearchParams } from "expo-router";

export default function OrderDetailsRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return <OrderDetailsView id={id} />;
}
