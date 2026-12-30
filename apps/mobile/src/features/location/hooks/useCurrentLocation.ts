import { useLocation } from "@/src/features/location/hooks/useLocation";
import * as Location from "expo-location";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import type { Region } from "react-native-maps";
import { useReverseGeocode } from "@/src/features/location/hooks/useReverseGeocode";

type Coords = { latitude: number; longitude: number };

const DEFAULT_REGION: Region = {
  latitude: 50.4501,
  longitude: 30.5234,
  latitudeDelta: 0.02,
  longitudeDelta: 0.02,
};

export function useCurrentLocation() {
  const { setLocation } = useLocation();
  const [region, setRegion] = useState<Region>(DEFAULT_REGION);
  const [picked, setPicked] = useState<Coords | null>(null);
  const [loading, setLoading] = useState(true);

  const { data: address = "Selected location", isFetching } = useReverseGeocode(picked);

  useEffect(() => {
    let cancelled = false;
    const init = async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") return;

        const pos = await Location.getCurrentPositionAsync({});
        const coords = {
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude
        };

        if (cancelled) return;
        setPicked(coords);
        setRegion((prev) => ({ ...prev, ...coords }));
      } catch {
        // The current position is only a suggestion: the address can be chosen on the map.
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    void init();
    return () => { cancelled = true; };
  }, []);

  // Also called when the marker is dragged to a new place.
  const onMapPress = (event: { nativeEvent: { coordinate: Coords } }) => {
    setPicked(event.nativeEvent.coordinate);
  };

  const onConfirm = () => {
    if (!picked || isFetching) return;
    setLocation(picked, address);
    router.back();
  };

  return {
    region,
    picked,
    loading,
    addressLabel: !picked
      ? "Tap the map to choose an address"
      : isFetching
        ? "Finding the address..."
        : address,
    canConfirm: !!picked && !isFetching,
    onMapPress,
    onConfirm
  }
}