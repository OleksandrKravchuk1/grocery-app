import { Platform } from "react-native";

const supportsGlass = Platform.OS === "ios" && parseInt(String(Platform.Version), 10) >= 26;

/** Liquid Glass needs iOS 26. On older versions SwiftUI would draw a "glass" button without a background. */
export const GLASS_BUTTON_STYLE = supportsGlass ? "glass" : "bordered";
