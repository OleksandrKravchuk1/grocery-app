import { DEFAULT_USER_COORD, RESTAURANT_COORD } from "@/src/features/order/constants/order";
import { useDeliveryStatus } from "@/src/features/order/hooks/useDeliveryStatus";
import { useOrder } from "@/src/features/order/hooks/useOrder";
import { fetchRoute, type LatLng } from "@/src/features/order/services/routing";
import { useEffect, useState } from "react";
import { AnimatedRegion } from "react-native-maps";

export function useOrderTracking(orderId: number) {
  const { data: order, isLoading } = useOrder(String(orderId));
  const latitude = order?.delivery_lat ?? DEFAULT_USER_COORD.latitude;
  const longitude = order?.delivery_lng ?? DEFAULT_USER_COORD.longitude;

  const { data: delivery } = useDeliveryStatus(orderId);
  const status = delivery?.status ?? "pending";
  const isDelivered = status === "delivered";
  const location = delivery?.location;

  const [routeCoords, setRouteCoords] = useState<LatLng[]>([]);
  const [rating, setRating] = useState(0);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [courierCoord] = useState(
    () => new AnimatedRegion({ ...RESTAURANT_COORD, latitudeDelta: 0.05, longitudeDelta: 0.05 }),
  );

  useEffect(() => {
    if (isLoading) return;

    let isCurrent = true;
    void fetchRoute(RESTAURANT_COORD, { latitude, longitude }).then((points) => {
      if (isCurrent) setRouteCoords(points);
    });
    return () => {
      isCurrent = false;
    };
  }, [isLoading, latitude, longitude]);

  useEffect(() => {
    if (!location) return;
    courierCoord
      .timing({
        latitude: location.latitude,
        longitude: location.longitude,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
        duration: 2500,
        useNativeDriver: false,
        toValue: 0,
      } as any)
      .start();
  }, [location, courierCoord]);

  return {
    isLoading,
    status,
    isDelivered,
    isConfirmed,
    routeCoords,
    courierCoord,
    userCoord: { latitude, longitude },
    initialRegion: {
      latitude: (RESTAURANT_COORD.latitude + latitude) / 2,
      longitude: (RESTAURANT_COORD.longitude + longitude) / 2,
      latitudeDelta: Math.abs(RESTAURANT_COORD.latitude - latitude) * 2.5 + 0.02,
      longitudeDelta: Math.abs(RESTAURANT_COORD.longitude - longitude) * 2.5 + 0.02,
    },
    rating,
    setRating,
    confirmRating: () => setIsConfirmed(true),
  };
}
