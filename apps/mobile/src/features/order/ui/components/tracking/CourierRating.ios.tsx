import { useAppTheme } from "@/src/context/ThemeContext";
import { COURIER, RATING_COLOR, RATING_LABELS } from "@/src/features/order/constants/order";
import type { CourierRatingProps } from "@/src/features/order/types/trackingTypes";
import { BottomSheet, Button, Group, Host, HStack, Image, Text, VStack } from "@expo/ui/swift-ui";
import {
  accessibilityLabel,
  buttonStyle,
  controlSize,
  font,
  foregroundStyle,
  frame,
  padding,
  presentationDragIndicator,
  tint,
} from "@expo/ui/swift-ui/modifiers";

export function CourierRating({ visible, rating, onRate, onConfirm }: CourierRatingProps) {
  const { colors: theme, isDark } = useAppTheme();

  // Swiping the sheet down finishes the order too, with the stars chosen so far.
  const handlePresentedChange = (isPresented: boolean) => {
    if (!isPresented) onConfirm();
  };

  return (
    <Host
      style={{ position: "absolute", width: 1, height: 1 }}
      colorScheme={isDark ? "dark" : "light"}
      seedColor={theme.accent}
    >
      <BottomSheet isPresented={visible} onIsPresentedChange={handlePresentedChange} fitToContents>
        <Group modifiers={[presentationDragIndicator("visible"), tint(theme.accent)]}>
          <VStack spacing={20} modifiers={[padding({ top: 36, bottom: 16, horizontal: 24 })]}>
            <VStack spacing={4}>
              <Text modifiers={[font({ textStyle: "title2", weight: "bold" })]}>
                Order Delivered!
              </Text>
              <Text modifiers={[font({ textStyle: "subheadline" }), foregroundStyle(theme.muted)]}>
                {`${COURIER.name} • ${COURIER.vehicle}`}
              </Text>
            </VStack>

            <VStack spacing={4}>
              <Text modifiers={[font({ textStyle: "headline" })]}>How was your delivery?</Text>
              <Text modifiers={[font({ textStyle: "subheadline" }), foregroundStyle(theme.muted)]}>
                {RATING_LABELS[rating] || "Tap a star to rate"}
              </Text>
            </VStack>

            <HStack spacing={12}>
              {[1, 2, 3, 4, 5].map((star) => (
                <Button
                  key={star}
                  onPress={() => onRate(star)}
                  modifiers={[
                    buttonStyle("plain"),
                    accessibilityLabel(`${star} of 5, ${RATING_LABELS[star]}`),
                  ]}
                >
                  <Image
                    systemName={rating >= star ? "star.fill" : "star"}
                    size={34}
                    color={rating >= star ? RATING_COLOR : theme.muted}
                  />
                </Button>
              ))}
            </HStack>

            <Button
              onPress={onConfirm}
              modifiers={[buttonStyle("borderedProminent"), controlSize("large")]}
            >
              <Text modifiers={[frame({ maxWidth: Infinity })]}>
                {rating > 0 ? "Submit Rating" : "Skip"}
              </Text>
            </Button>
          </VStack>
        </Group>
      </BottomSheet>
    </Host>
  );
}
