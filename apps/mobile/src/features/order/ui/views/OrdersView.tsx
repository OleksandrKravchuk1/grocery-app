import { ErrorView } from '@/src/components/feedback/ErrorView';
import { LoadingView } from '@/src/components/feedback/LoadingView';
import { useAppTheme } from "@/src/context/ThemeContext";
import { OrderCard } from '@/src/features/order/ui/components/list/OrderCard';
import { useOrders } from "@/src/features/order/hooks/useOrders";
import { FlatList, StyleSheet } from 'react-native';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { OrdersEmpty } from '@/src/features/order/ui/components/list/OrdersEmpty';

export function OrdersView() {
  const { colors: theme } = useAppTheme();
  const insets = useSafeAreaInsets();

  const { data: orders = [], isLoading, error, refetch } = useOrders();

  if (error) return <ErrorView message="Failed to load orders. Please try again." onRetry={refetch} />;

  if (isLoading) return <LoadingView accessibilityLabel="Loading orders..." />;

  return (
    <Animated.View style={[styles.container, { backgroundColor: theme.screen }]}>
      <FlatList
        data={orders}
        renderItem={({ item }) => (
          <OrderCard item={item} />
        )}
        keyExtractor={(item) => item.id}
        scrollEnabled={true}
        contentContainerStyle={[
          styles.listContent,
          { paddingTop: insets.top + 56, paddingBottom: insets.bottom + 20 }
        ]}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={OrdersEmpty}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 16,
  },
});
