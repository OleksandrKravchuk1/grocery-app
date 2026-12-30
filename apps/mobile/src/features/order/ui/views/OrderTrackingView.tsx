import { LoadingView } from "@/src/components/feedback/LoadingView";
import { useAppTheme } from "@/src/context/ThemeContext";
import { RESTAURANT_COORD } from "@/src/features/order/constants/order";
import { useOrderTracking } from "@/src/features/order/hooks/useOrderTracking";
import { CourierRating } from "@/src/features/order/ui/components/tracking/CourierRating";
import { CompletedPanel, TrackingPanel } from "@/src/features/order/ui/components/tracking/TrackingPanel";
import { router } from "expo-router";
import type { ComponentType } from "react";
import { StyleSheet, View } from "react-native";
import MapView, { Marker, Polyline, type MapMarkerProps } from "react-native-maps";

// Animated.createAnimatedComponent loses the marker props under React Native's strict types.
const AnimatedMarker = Marker.Animated as unknown as ComponentType<
  Omit<MapMarkerProps, "coordinate"> & { coordinate: unknown }
>;

export function OrderTrackingView({ id }: { id: string }) {
  const { colors: theme } = useAppTheme();
  const {
    isLoading,
    status,
    isDelivered,
    isConfirmed,
    routeCoords,
    courierCoord,
    userCoord,
    initialRegion,
    rating,
    setRating,
    confirmRating,
  } = useOrderTracking(Number(id));

  // The map reads its region only once, so it needs the address first.
  if (isLoading) return <LoadingView accessibilityLabel="Loading order" />;

  return (
    <View style={styles.container}>
      <MapView style={styles.map} initialRegion={initialRegion}>
        <Marker coordinate={RESTAURANT_COORD} title="Restaurant" pinColor="red" />
        <Marker coordinate={userCoord} title="Delivery address" pinColor="blue" />

        <AnimatedMarker
          coordinate={courierCoord}
          title={isDelivered ? "Delivered here 🎉" : "Courier"}
          pinColor="green"
          zIndex={2}
        />

        {routeCoords.length > 0 && (
          <Polyline
            coordinates={routeCoords}
            strokeWidth={4}
            strokeColor={isDelivered ? theme.muted : theme.accent}
            lineDashPattern={isDelivered ? [6, 4] : undefined}
          />
        )}
      </MapView>

      {isConfirmed ? (
        <CompletedPanel rating={rating} onDone={() => router.dismissTo("/profile/orders")} />
      ) : (
        <TrackingPanel status={status} isDelivered={isDelivered} />
      )}

      <CourierRating
        visible={isDelivered && !isConfirmed}
        rating={rating}
        onRate={setRating}
        onConfirm={confirmRating}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    ...StyleSheet.absoluteFill,
  },
});
