import { useAppTheme } from "@/src/context/ThemeContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Constants from "expo-constants";
import { useEffect, useState } from "react";
import { NOTIFICATIONS_KEY } from "@/src/features/settings/constants/settings";

export function useSettings() {
  const { mode, setMode } = useAppTheme();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem(NOTIFICATIONS_KEY)
      .then((stored) => {
        if (stored !== null) setNotificationsEnabled(stored === "true");
      })
      .catch(() => { });
  }, []);

  const toggleNotifications = (value: boolean) => {
    setNotificationsEnabled(value);
    AsyncStorage.setItem(NOTIFICATIONS_KEY, String(value)).catch(() => { });
  };

  return {
    themeMode: mode,
    setThemeMode: setMode,
    notificationsEnabled,
    toggleNotifications,
    appVersion: Constants.expoConfig?.version ?? "1.0.0",
    buildNumber: String(Constants.expoConfig?.extra?.buildNumber ?? "1"),
  };
}