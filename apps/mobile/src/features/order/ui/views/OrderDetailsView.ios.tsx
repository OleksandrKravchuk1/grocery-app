import { ErrorView } from "@/src/components/feedback/ErrorView";
import { LoadingView } from "@/src/components/feedback/LoadingView";
import { useAppTheme } from "@/src/context/ThemeContext";
import { useOrder } from "@/src/features/order/hooks/useOrder";
import { useOrderStatus } from "@/src/features/order/hooks/useOrderStatus";
import { OrderItemList } from "@/src/features/order/ui/components/details/OrderItemList.ios";
import { OrderTimeline } from "@/src/features/order/ui/components/details/OrderTimeline.ios";
import {
  formatDate,
  formatStatus,
  getStatusColor,
  isFinishedStatus,
} from "@/src/features/order/utils/orders";
import { Button, Form, Host, LabeledContent, Section, Text } from "@expo/ui/swift-ui";
import { bold, foregroundStyle } from "@expo/ui/swift-ui/modifiers";
import { router } from "expo-router";

export function OrderDetailsView({ id }: { id: string }) {
  const { colors: theme, isDark } = useAppTheme();
  const { data: order, isLoading, refetch } = useOrder(id);
  const status = useOrderStatus(order);

  if (isLoading) return <LoadingView accessibilityLabel="Loading order" />;
  if (!order) return <ErrorView message="Failed to load the order." onRetry={refetch} />;

  return (
    <Host style={{ flex: 1 }} colorScheme={isDark ? "dark" : "light"} seedColor={theme.accent}>
      <Form>
        <Section>
          <LabeledContent label="Order">
            <Text>{`#${order.id}`}</Text>
          </LabeledContent>
          <LabeledContent label="Placed">
            <Text>{formatDate(order.created_at)}</Text>
          </LabeledContent>
          <LabeledContent label="Status">
            <Text modifiers={[foregroundStyle(getStatusColor(status, theme))]}>
              {formatStatus(status)}
            </Text>
          </LabeledContent>
        </Section>

        <Section title="Track Order">
          <OrderTimeline status={status} />
          {isFinishedStatus(status) ? null : (
            <Button
              label="Live Tracking"
              systemImage="map"
              onPress={() => router.push(`/profile/orders/${order.id}/tracking`)}
            />
          )}
        </Section>

        {order.delivery_address ? (
          <Section title="Delivery Address">
            <Text>{order.delivery_address}</Text>
          </Section>
        ) : null}

        <Section title="Order Items">
          <OrderItemList items={order.order_items} />
          <LabeledContent label="Total">
            <Text modifiers={[bold(), foregroundStyle(theme.text)]}>
              {`$${order.total_price.toFixed(2)}`}
            </Text>
          </LabeledContent>
        </Section>
      </Form>
    </Host>
  );
}
