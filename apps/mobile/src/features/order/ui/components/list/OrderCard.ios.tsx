import { useAppTheme } from "@/src/context/ThemeContext";
import { useOrderStatus } from "@/src/features/order/hooks/useOrderStatus";
import {
  formatDate,
  formatItemCount,
  formatStatus,
  getStatusColor,
} from "@/src/features/order/utilities/orders";
import type { Order } from "@/src/types/order";
import { Button, HStack, Image, Spacer, Text, VStack } from "@expo/ui/swift-ui";
import { accessibilityHidden, font, foregroundStyle } from "@expo/ui/swift-ui/modifiers";
import { router } from "expo-router";

export function OrderCard({ item }: { item: Order }) {
  const { colors: theme } = useAppTheme();
  const status = useOrderStatus(item);

  const primary = [font({ textStyle: "headline" }), foregroundStyle(theme.text)];
  const secondary = [font({ textStyle: "subheadline" }), foregroundStyle(theme.muted)];

  return (
    <Button onPress={() => router.push(`/profile/orders/${item.id}`)}>
      <HStack spacing={12}>
        <VStack alignment="leading" spacing={4}>
          <Text modifiers={primary}>{`Order #${item.id}`}</Text>
          <Text modifiers={secondary}>{formatDate(item.created_at)}</Text>
          <Text modifiers={secondary}>{formatItemCount(item.order_items?.length ?? 0)}</Text>
        </VStack>
        <Spacer />
        <VStack alignment="trailing" spacing={4}>
          <Text modifiers={primary}>{`$${Number(item.total_price).toFixed(2)}`}</Text>
          <Text
            modifiers={[
              font({ textStyle: "subheadline", weight: "medium" }),
              foregroundStyle(getStatusColor(status, theme)),
            ]}
          >
            {formatStatus(status)}
          </Text>
        </VStack>
        <Image
          systemName="chevron.right"
          size={13}
          color={theme.muted}
          modifiers={[accessibilityHidden()]}
        />
      </HStack>
    </Button>
  );
}
