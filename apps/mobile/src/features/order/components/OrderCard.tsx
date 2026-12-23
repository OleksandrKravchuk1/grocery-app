import { Separator } from "@/src/components/ui/Separator";
import { useAppTheme } from "@/src/context/ThemeContext";
import { formatDate, getStatusColor } from "@/src/features/order/utilities/orders";
import { Order } from "@/src/types/order";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, useSegments } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useDeliveryStatus } from "../hooks/useDeliveryStatus.query";

export function OrderCard({ item }: { item: Order }) {
  const { colors: theme } = useAppTheme();
  const router = useRouter();
  const segments = useSegments() as string[];

  const orderId = Number(item.id);

  const { data: delivery } = useDeliveryStatus(orderId);
  const currentStatus = delivery?.status ?? item.status ?? 'pending';

  // Determine which tab stack we're in (profile or menu)
  const tabRoot = segments[1] === "profile" ? "profile" : "menu";

  const handleOnPress = () => {
    router.push(`/${tabRoot}/orders/${item.id}` as any)
  }

  return (
    <Pressable
      style={({ pressed }) => [
        styles.orderCard,
        {
          backgroundColor: theme.card,
          opacity: pressed ? 0.8 : 1,
        },
      ]}
      onPress={handleOnPress}
    >
      <View style={styles.orderHeader}>
        <View style={styles.orderInfo}>
          <Text style={[styles.orderId, { color: theme.text }]}>
            Order #{item.id.toString().slice(0, 8)}
          </Text>
          <Text style={[styles.orderDate, { color: theme.muted }]}>
            {formatDate(item.created_at)}
          </Text>
        </View>
        <View
          style={[
            styles.statusBadge,
            { backgroundColor: getStatusColor(currentStatus, theme) + '20' },
          ]}
        >
          <Text style={[styles.statusText, { color: getStatusColor(currentStatus, theme) }]}>
            {currentStatus?.charAt(0).toUpperCase() + currentStatus?.slice(1).toLowerCase()}
          </Text>
        </View>
      </View>

      <Separator />

      <View style={styles.orderContent}>
        <Text style={[styles.itemCount, { color: theme.muted }]}>
          {item.order_items?.length || 0} item{item.order_items?.length !== 1 ? 's' : ''}
        </Text>
        <Text style={[styles.totalPrice, { color: theme.text }]}>
          ${item.total_price.toFixed(2)}
        </Text>
      </View>

      <View style={styles.actionRow}>
        <Ionicons
          name="chevron-forward"
          size={20}
          color={theme.muted}
          accessible={false}
        />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  orderCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  orderInfo: {
    flex: 1,
  },
  orderId: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  orderDate: {
    fontSize: 12,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginLeft: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  orderContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  itemCount: {
    fontSize: 13,
  },
  totalPrice: {
    fontSize: 18,
    fontWeight: '700',
  },
  actionRow: {
    alignItems: 'flex-end',
  },
});
