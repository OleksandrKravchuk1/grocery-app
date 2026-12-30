import { palette } from "@/src/constants/colors";
import { ErrorView } from "@/src/components/feedback/ErrorView";
import { LoadingView } from "@/src/components/feedback/LoadingView";
import { useAppTheme } from "@/src/context/ThemeContext";
import { useOrder } from "@/src/features/order/hooks/useOrder";
import { useOrderStatus } from "@/src/features/order/hooks/useOrderStatus";
import { OrderItemList } from "@/src/features/order/ui/components/details/OrderItemList";
import { OrderTimeline } from "@/src/features/order/ui/components/details/OrderTimeline";
import {
  formatDate,
  formatStatus,
  getStatusColor,
  isFinishedStatus,
} from "@/src/features/order/utils/orders";
import { router } from "expo-router";
import { SymbolView } from "expo-symbols";
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function OrderDetailsView({ id }: { id: string }) {
  const { colors: theme } = useAppTheme();
  const insets = useSafeAreaInsets();
  const { data: order, isLoading, refetch } = useOrder(id);
  const currentStatus = useOrderStatus(order);

  if (isLoading) return <LoadingView accessibilityLabel="Loading order" />;
  if (!order) return <ErrorView message="Failed to load the order." onRetry={refetch} />;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.screen }]}
      contentContainerStyle={[
        styles.content,
        { paddingTop: Platform.OS === 'android' ? insets.top + 56 : 16, paddingBottom: Platform.OS === "android" ? insets.bottom + 24 : 24 }
      ]}
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.headerCard, { backgroundColor: theme.card, ...cardShadow }]}>
        <View style={styles.headerTop}>
          <Text style={[styles.orderId, { color: theme.text }]}>Order #{order.id.toString().slice(0, 8)}</Text>
          <View style={[styles.statusBadge, { backgroundColor: getStatusColor(currentStatus, theme) + '20' }]}>
            <Text style={[styles.statusText, { color: getStatusColor(currentStatus, theme) }]}>
              {formatStatus(currentStatus)}
            </Text>
          </View>
        </View>
        <Text style={[styles.orderDate, { color: theme.muted }]}>{formatDate(order.created_at)}</Text>
      </View>

      <View style={[styles.card, { backgroundColor: theme.card, ...cardShadow }]}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Track Order</Text>
        <OrderTimeline status={currentStatus} />

        {!isFinishedStatus(currentStatus) && (
          <Pressable
            style={[styles.trackButton, { backgroundColor: theme.accent }]}
            onPress={() => router.push(`/profile/orders/${order.id}/tracking`)}
            accessibilityRole="button"
            accessibilityLabel="Live Tracking"
          >
            <SymbolView name={{ ios: "map", android: "map" }} size={20} tintColor={palette.white} />
            <Text style={styles.trackButtonText}>Live Tracking</Text>
          </Pressable>
        )}
      </View>

      {order.delivery_address ? (
        <View style={[styles.card, { backgroundColor: theme.card, ...cardShadow }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Delivery Address</Text>
          <Text style={{ color: theme.text }}>{order.delivery_address}</Text>
        </View>
      ) : null}

      <View style={[styles.card, { backgroundColor: theme.card, ...cardShadow }]}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Order Items</Text>
        <OrderItemList items={order.order_items} />

        <View style={[styles.totalRow, { borderTopColor: theme.border }]}>
          <Text style={[styles.totalLabel, { color: theme.text }]}>Total</Text>
          <Text style={[styles.totalValue, { color: theme.text }]}>${order.total_price.toFixed(2)}</Text>
        </View>
      </View>

    </ScrollView>
  );
}

const cardShadow = Platform.select({
  ios: {
    shadowColor: palette.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  android: {
    elevation: 2,
  },
  default: {},
}) as object;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
    gap: 16,
  },
  headerCard: {
    padding: 16,
    borderRadius: 16,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  orderId: {
    fontSize: 18,
    fontWeight: '700',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  orderDate: {
    fontSize: 14,
  },
  card: {
    padding: 16,
    borderRadius: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  trackButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    borderRadius: 12,
    marginTop: 12,
    gap: 8,
  },
  trackButtonText: {
    color: palette.white,
    fontSize: 16,
    fontWeight: '600',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '500',
  },
  totalValue: {
    fontSize: 20,
    fontWeight: '700',
  },
});
