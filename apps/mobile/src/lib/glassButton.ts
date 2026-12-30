import { Platform } from "react-native";

/** Liquid Glass needs iOS 26. */
export const SUPPORTS_GLASS = Platform.OS === "ios" && parseInt(String(Platform.Version), 10) >= 26;

/** On older versions SwiftUI would draw a "glass" button without a background. */
export const GLASS_BUTTON_STYLE = SUPPORTS_GLASS ? "glass" : "bordered";

/** The same for the main action of a screen: filled with the accent color. */
export const GLASS_PROMINENT_BUTTON_STYLE = SUPPORTS_GLASS ? "glassProminent" : "borderedProminent";
