import { useAppTheme } from "@/src/context/ThemeContext";
import { legacyHeaderBlur } from "@/src/utilities/headerBlur";
import { Stack } from "expo-router";

export default function CartLayout() {
  const { isDark } = useAppTheme();
  return (
    <Stack
      screenOptions={{
        headerTransparent: true,
        headerLargeTitleEnabled: true,
        headerBlurEffect: legacyHeaderBlur(isDark ? 'systemChromeMaterial' : 'light'),
      }}
    >
      <Stack.Screen
        name='index'
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  )
}