import { useAppTheme } from "@/src/context/ThemeContext";
import type { CartItemRowProps } from "@/src/features/cart/types/cartTypes";
import {
  Button,
  HStack,
  RNHostView,
  Spacer,
  Stepper,
  SwipeActions,
  Text,
  VStack,
} from "@expo/ui/swift-ui";
import {
  accessibilityLabel,
  bold,
  foregroundStyle,
  labelsHidden,
  lineLimit,
  monospacedDigit,
  tint,
} from "@expo/ui/swift-ui/modifiers";
import { Image } from "expo-image";

// Without a maximum, the native stepper stops at 100.
const MAX_QUANTITY = 999;

export function CartItemRow({ item, onQuantityChange, onRemove }: CartItemRowProps) {
  const { colors: theme } = useAppTheme();
  const { product, quantity } = item;

  return (
    <SwipeActions>
      <HStack spacing={12}>
        {/* The SwiftUI image loads only local files. */}
        <RNHostView matchContents>
          <Image
            source={product.image || null}
            style={{ width: 64, height: 64, borderRadius: 10, backgroundColor: theme.thumbnailBg }}
            contentFit="contain"
            accessible={false}
          />
        </RNHostView>
        <VStack alignment="leading" spacing={6}>
          <Text modifiers={[lineLimit(2), foregroundStyle(theme.text)]}>{product.title}</Text>
          <HStack spacing={12}>
            <Text modifiers={[bold(), monospacedDigit(), foregroundStyle(theme.text)]}>
              {`$${(product.price * quantity).toFixed(2)}`}
            </Text>
            <Spacer />
            <Text
              modifiers={[
                monospacedDigit(),
                foregroundStyle(theme.text),
                accessibilityLabel(`Quantity: ${quantity}`),
              ]}
            >
              {`${quantity}`}
            </Text>
            {/* Going below 1 removes the product. */}
            <Stepper
              label={`Quantity of ${product.title}`}
              value={quantity}
              min={0}
              max={MAX_QUANTITY}
              onValueChange={(value) => (value === 0 ? onRemove() : onQuantityChange(value))}
              modifiers={[labelsHidden()]}
            />
          </HStack>
        </VStack>
      </HStack>
      <SwipeActions.Actions>
        <Button label="Remove" systemImage="trash" onPress={onRemove} modifiers={[tint(theme.danger)]} />
      </SwipeActions.Actions>
    </SwipeActions>
  );
}
