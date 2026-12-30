import { useAppTheme } from "@/src/context/ThemeContext";
import { getTimelineSteps, type TimelineStepState } from "@/src/features/order/utils/orderTimeline";
import { HStack, Image, Text, VStack } from "@expo/ui/swift-ui";
import {
  accessibilityElement,
  accessibilityLabel,
  font,
  foregroundStyle,
} from "@expo/ui/swift-ui/modifiers";
import type { SFSymbol } from "expo-symbols";

const STEP_SYMBOLS: Record<TimelineStepState, SFSymbol> = {
  past: "checkmark.circle.fill",
  current: "circle.inset.filled",
  future: "circle",
  cancelled: "xmark.circle.fill",
};

const STEP_STATE_LABELS: Record<TimelineStepState, string> = {
  past: "done",
  current: "current step",
  future: "not started",
  cancelled: "",
};

/** Rows for a SwiftUI section, one per step. */
export function OrderTimeline({ status }: { status: string }) {
  const { colors: theme } = useAppTheme();

  const symbolColors: Record<TimelineStepState, string> = {
    past: theme.accent,
    current: theme.accent,
    future: theme.muted,
    cancelled: theme.danger,
  };

  return (
    <>
      {getTimelineSteps(status).map(({ id, label, hint, state }) => (
        <HStack
          key={id}
          spacing={12}
          modifiers={[
            accessibilityElement("ignore"),
            accessibilityLabel([label, STEP_STATE_LABELS[state], hint].filter(Boolean).join(", ")),
          ]}
        >
          <Image
            systemName={STEP_SYMBOLS[state]}
            color={symbolColors[state]}
            modifiers={[font({ textStyle: "title3" })]}
          />
          <VStack alignment="leading" spacing={2}>
            <Text
              modifiers={[
                font({ textStyle: "body", weight: state === "current" ? "semibold" : "regular" }),
                foregroundStyle(state === "future" ? theme.muted : theme.text),
              ]}
            >
              {label}
            </Text>
            {hint ? (
              <Text modifiers={[font({ textStyle: "footnote" }), foregroundStyle(theme.accent)]}>
                {hint}
              </Text>
            ) : null}
          </VStack>
        </HStack>
      ))}
    </>
  );
}
