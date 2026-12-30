import { useAppTheme } from "@/src/context/ThemeContext";
import { getTimelineSteps, type TimelineStepState } from "@/src/features/order/utils/orderTimeline";
import { SymbolView, type SymbolViewProps } from "expo-symbols";
import { StyleSheet, Text, View } from "react-native";

const STEP_ICONS: Record<TimelineStepState, SymbolViewProps["name"]> = {
  past: { ios: "checkmark.circle.fill", android: "check_circle" },
  current: { ios: "circle.inset.filled", android: "radio_button_checked" },
  future: { ios: "circle", android: "radio_button_unchecked" },
  cancelled: { ios: "xmark.circle.fill", android: "cancel" },
};

export function OrderTimeline({ status }: { status: string }) {
  const { colors: theme } = useAppTheme();
  const steps = getTimelineSteps(status);

  const iconColors: Record<TimelineStepState, string> = {
    past: theme.accent,
    current: theme.accent,
    future: theme.muted,
    cancelled: theme.danger,
  };

  return (
    <View style={styles.container}>
      {steps.map(({ id, label, hint, state }, index) => (
        <View key={id} style={styles.stepRow}>
          <View style={styles.timelineCol}>
            <SymbolView name={STEP_ICONS[state]} size={24} tintColor={iconColors[state]} />
            {index < steps.length - 1 && (
              <View
                style={[
                  styles.line,
                  { backgroundColor: state === "past" ? theme.accent : theme.border },
                ]}
              />
            )}
          </View>

          <View style={styles.textCol}>
            <Text
              style={[
                styles.label,
                {
                  color: state === "future" ? theme.muted : theme.text,
                  fontWeight: state === "current" || state === "cancelled" ? "700" : "500",
                },
              ]}
            >
              {label}
            </Text>
            {hint && <Text style={[styles.subLabel, { color: theme.accent }]}>{hint}</Text>}
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
  },
  stepRow: {
    flexDirection: 'row',
    minHeight: 56,
  },
  timelineCol: {
    alignItems: 'center',
    width: 32,
    marginRight: 12,
  },
  line: {
    width: 2,
    flex: 1,
    marginVertical: 4,
    borderRadius: 1,
  },
  textCol: {
    flex: 1,
    paddingTop: 2,
    paddingBottom: 16,
  },
  label: {
    fontSize: 16,
  },
  subLabel: {
    fontSize: 13,
    marginTop: 4,
    fontWeight: '500',
  },
});
