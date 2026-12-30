import { ErrorView } from "@/src/components/feedback/ErrorView";
import { LoadingView } from "@/src/components/feedback/LoadingView";
import { useAppTheme } from "@/src/context/ThemeContext";
import { useOrders } from "@/src/features/order/hooks/useOrders";
import { OrderCard } from "@/src/features/order/ui/components/list/OrderCard.ios";
import { OrdersEmpty } from "@/src/features/order/ui/components/list/OrdersEmpty";
import type { Order } from "@/src/types/order";
import { Host, List } from "@expo/ui/swift-ui";
import { refreshable } from "@expo/ui/swift-ui/modifiers";

export function OrdersView() {
  const { colors: theme, isDark } = useAppTheme();
  const { data, isLoading, isLoadingError, refetch } = useOrders();
  const orders: Order[] = data ?? [];

  if (isLoadingError) {
    return <ErrorView message="Failed to load orders. Please try again." onRetry={refetch} />;
  }
  if (isLoading) return <LoadingView accessibilityLabel="Loading orders..." />;
  if (orders.length === 0) return <OrdersEmpty />;

  const refresh = async () => {
    await refetch();
  };

  return (
    <Host style={{ flex: 1 }} colorScheme={isDark ? "dark" : "light"} seedColor={theme.accent}>
      <List modifiers={[refreshable(refresh)]}>
        <List.ForEach data={orders} keyExtractor={(order) => String(order.id)}>
          {({ item }) => <OrderCard item={item} />}
        </List.ForEach>
      </List>
    </Host>
  );
}
