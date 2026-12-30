import { ThemeMode } from "@/src/context/ThemeContext";

export const NOTIFICATIONS_KEY = "@notifications_enabled";

export const THEME_OPTIONS: { value: ThemeMode; label: string; icon: string }[] = [
  { value: "system", label: "System", icon: "phone-portrait-outline" },
  { value: "light", label: "Light", icon: "sunny-outline" },
  { value: "dark", label: "Dark", icon: "moon-outline" },
];