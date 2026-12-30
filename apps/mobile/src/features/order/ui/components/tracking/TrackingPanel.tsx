import { palette } from "@/src/constants/colors";
import { useAppTheme } from "@/src/context/ThemeContext";
import { COURIER } from "@/src/features/order/constants/order";
import { getStatusLabel } from "@/src/features/order/utils/orders";
import { SymbolView } from "expo-symbols";
import type { ReactNode } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

function Panel({ children }: { children: ReactNode }) {
  const { colors: theme } = useAppTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[styles.panel, { backgroundColor: theme.card, paddingBottom: insets.bottom + 24 }]}
    >
      {children}
    </View>
  );
}

/** The courier and the delivery status, shown under the map until the order is confirmed. */
export function TrackingPanel({ status, isDelivered }: { status: string; isDelivered: boolean }) {
  const { colors: theme } = useAppTheme();

  return (
    <Panel>
      <View style={styles.deliveryInfo}>
        <Text style={[styles.title, { color: isDelivered ? theme.accent : theme.text }]}>
          {isDelivered ? getStatusLabel(status) : "15-20 min."}
        </Text>
        {!isDelivered && (
          <Text style={[styles.subtitle, { color: theme.muted }]}>{getStatusLabel(status)}</Text>
        )}
      </View>

      <View style={styles.courierProfile}>
        <Image source={{ uri: COURIER.avatar }} style={styles.avatar} accessible={false} />
        <View style={styles.courierDetails}>
          <Text style={[styles.courierName, { color: theme.text }]}>{COURIER.name}</Text>
          <Text style={[styles.courierVehicle, { color: theme.muted }]}>{COURIER.vehicle}</Text>
        </View>

        {!isDelivered && (
          <Pressable
            style={[styles.callButton, { backgroundColor: theme.accent }]}
            accessibilityRole="button"
            accessibilityLabel="Call the courier"
          >
            <SymbolView
              name={{ ios: "phone.fill", android: "call" }}
              size={20}
              tintColor={palette.white}
            />
          </Pressable>
        )}
      </View>
    </Panel>
  );
}

/** Replaces TrackingPanel once the delivery is rated or the rating is skipped. */
export function CompletedPanel({ rating, onDone }: { rating: number; onDone: () => void }) {
  const { colors: theme } = useAppTheme();

  return (
    <Panel>
      <View style={styles.completedRow}>
        <SymbolView
          name={{ ios: "checkmark.circle.fill", android: "check_circle" }}
          size={40}
          tintColor={theme.accent}
        />
        <View>
          <Text style={[styles.title, { color: theme.text }]}>Order complete</Text>
          <Text
            style={[styles.subtitle, { color: theme.muted }]}
            accessibilityLabel={rating > 0 ? `Rated ${rating} of 5` : undefined}
          >
            {rating > 0 ? "★".repeat(rating) : "Not rated"}
          </Text>
        </View>
      </View>
      <Pressable
        style={[styles.doneButton, { backgroundColor: theme.accent }]}
        onPress={onDone}
        accessibilityRole="button"
        accessibilityLabel="Back to orders"
      >
        <Text style={styles.doneButtonText}>Back to orders</Text>
      </Pressable>
    </Panel>
  );
}

const styles = StyleSheet.create({
  panel: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    shadowColor: palette.black,
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 10,
  },
  deliveryInfo: {
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
  },
  subtitle: {
    fontSize: 16,
    marginTop: 4,
  },
  courierProfile: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: palette.placeholder,
  },
  courierDetails: {
    flex: 1,
    marginLeft: 12,
  },
  courierName: {
    fontSize: 16,
    fontWeight: "600",
  },
  courierVehicle: {
    fontSize: 14,
    marginTop: 2,
  },
  callButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  completedRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 20,
  },
  doneButton: {
    padding: 16,
    borderRadius: 100,
    alignItems: "center",
  },
  doneButtonText: {
    color: palette.white,
    fontSize: 16,
    fontWeight: "bold",
  },
});
