import { palette } from "@/src/constants/colors";
import { useAppTheme } from "@/src/context/ThemeContext";
import { useAuth } from "@/src/features/auth/hooks/useAuth";
import { legacyHeaderBlur } from "@/src/lib/headerBlur";
import { Stack } from "expo-router";

export default function ProfileLayout() {
  const { isDark } = useAppTheme();
  const { session } = useAuth();

  return (
    <Stack
      screenOptions={{
        headerShown: true,
        headerLargeTitle: false,
        headerTransparent: true,
        headerTintColor: isDark ? palette.white : palette.black,
        headerBlurEffect: legacyHeaderBlur(isDark ? 'systemChromeMaterial' : 'light'),
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          headerShown: !!session,
          headerTitle: "Profile",
          headerLargeTitle: true,
        }}
      />
      <Stack.Screen
        name="edit/index"
        options={{
          headerTitle: "Edit Profile",
        }}
      />
      <Stack.Screen
        name="orders/index"
        options={{
          headerTitle: "Your Orders",
        }}
      />
      <Stack.Screen
        name="orders/[id]/index"
        options={{
          headerTitle: "Order Details",
          headerBackTitle: "Orders",
        }}
      />
      <Stack.Screen
        name="orders/[id]/tracking"
        options={{
          headerTitle: "Track Order",
          headerBackTitle: "Details",
        }}
      />
      <Stack.Screen
        name="payment/index"
        options={{
          headerTitle: "Payment Methods",
        }}
      />
      <Stack.Screen
        name="settings/index"
        options={{
          headerTitle: "Settings",
        }}
      />
      <Stack.Screen
        name="support/index"
        options={{
          headerTitle: "Support",
        }}
      />
    </Stack>
  );
}
