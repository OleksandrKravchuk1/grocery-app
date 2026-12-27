import { Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function useInsets() {
  const insets = useSafeAreaInsets();

  const topInset = Platform.OS === 'android' ? insets.top + 56 : insets.top + 100;

  // The native iOS tab bar floats over the screen and is part of the bottom inset.
  // On other platforms the content already ends above the tab bar.
  const tabBarInset = Platform.OS === 'ios' ? insets.bottom : 0;

  return {
    ...insets,
    topInset,
    tabBarInset,
  };
}
