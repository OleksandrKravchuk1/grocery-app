import { useAppTheme } from "@/src/context/ThemeContext";
import type { Order } from "@/src/types/order";
import { HStack, RNHostView, Spacer, Text, VStack } from "@expo/ui/swift-ui";
import { font, foregroundStyle, lineLimit } from "@expo/ui/swift-ui/modifiers";
import { Image } from "expo-image";

/** Rows for a SwiftUI section, one per product. */
export function OrderItemList({ items }: { items: Order["order_items"] }) {
  const { colors: theme } = useAppTheme();

  if (!items || items.length === 0) {
    return <Text modifiers={[foregroundStyle(theme.muted)]}>No items found.</Text>;
  }

  return (
    <>
      {items.map((item) => (
        <HStack key={item.id} spacing={12}>
          {/* The SwiftUI image loads only local files. */}
          <RNHostView matchContents>
            <Image
              source={item.product?.image || null}
              style={{ width: 44, height: 44, borderRadius: 8, backgroundColor: theme.inputBg }}
              contentFit="cover"
              accessible={false}
            />
          </RNHostView>
          <VStack alignment="leading" spacing={2}>
            <Text modifiers={[lineLimit(2), foregroundStyle(theme.text)]}>
              {item.product?.title || "Unknown Product"}
            </Text>
            <Text modifiers={[font({ textStyle: "subheadline" }), foregroundStyle(theme.muted)]}>
              {`Qty: ${item.quantity}`}
            </Text>
          </VStack>
          <Spacer />
          <Text modifiers={[foregroundStyle(theme.text)]}>
            {`$${(item.price * item.quantity).toFixed(2)}`}
          </Text>
        </HStack>
      ))}
    </>
  );
}
