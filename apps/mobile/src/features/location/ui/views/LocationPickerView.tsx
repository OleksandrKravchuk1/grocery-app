import { LoadingView } from "@/src/components/feedback/LoadingView";
import { useAppTheme } from "@/src/context/ThemeContext";
import { useCurrentLocation } from "@/src/features/location/hooks/useCurrentLocation";
import { AddressPanel } from "@/src/features/location/ui/components/AddressPanel";
import { StyleSheet, View } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function LocationPickerView() {
  const { colors: theme, isDark } = useAppTheme();
  const { bottom } = useSafeAreaInsets();
  const { region, picked, loading, addressLabel, canConfirm, onMapPress, onConfirm } = useCurrentLocation();

  if (loading) return <LoadingView accessibilityLabel="Loading location picker" />;

  return (
    <View
      style={[styles.container, { backgroundColor: theme.screen, paddingBottom: bottom }]}
      accessibilityViewIsModal
    >
      <MapView
        style={styles.map}
        initialRegion={region}
        onPress={onMapPress}
        userInterfaceStyle={isDark ? "dark" : "light"}
        accessibilityLabel="Map for selecting your delivery location"
        accessibilityHint="Tap on the map to choose a location and then confirm the selected address below"
      >
        {picked && <Marker coordinate={picked} draggable onDragEnd={onMapPress} />}
      </MapView>

      <AddressPanel address={addressLabel} canConfirm={canConfirm} onConfirm={onConfirm} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
});
