import { Platform } from "react-native";

const hasSystemHeaderBlur = Platform.OS === "ios" && parseInt(String(Platform.Version), 10) >= 26;

/**
 * Header blur for iOS 18 and earlier. iOS 26 blurs the content under the header itself,
 * and a second blur on top of that hides the title.
 */
export function legacyHeaderBlur<T extends string>(effect: T): T | undefined {
  return hasSystemHeaderBlur ? undefined : effect;
}
