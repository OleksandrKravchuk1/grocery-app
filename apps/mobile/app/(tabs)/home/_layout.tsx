import { palette } from "@/src/constants/colors";
import { useAppTheme } from "@/src/context/ThemeContext";
import { legacyHeaderBlur } from "@/src/lib/headerBlur";
import { Stack } from "expo-router";
import { Platform } from "react-native";

export default function HomeLayout() {
  const { isDark } = useAppTheme();

  return (
    <Stack
      screenOptions={{
        headerTransparent: true,
        headerLargeTitleEnabled: true,
        headerTintColor: isDark ? palette.white : palette.black,
        headerBlurEffect: legacyHeaderBlur(isDark ? 'systemChromeMaterial' : 'light'),
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          headerShown: true,
          headerTitle: 'Home',
        }}
      />
      <Stack.Screen
        name="[categoryId]/index"
        options={({ route }) => {
          const params = route.params as { title?: string } | undefined;

          return {
            headerShown: true,
            headerTitle: params?.title ?? 'All',
            animation: 'slide_from_right',
          };
        }}
      />
      <Stack.Screen
        name="product/[id]/index"
        options={{
          // Only the system back button over the photo. Android draws its own button on the screen.
          headerShown: Platform.OS === 'ios',
          headerTitle: '',
          headerLargeTitleEnabled: false,
          headerBackButtonDisplayMode: 'minimal',
          headerBlurEffect: undefined,
          animation: 'slide_from_right',
        }}
      />

      <Stack.Screen
        name="cart"
        options={{
          headerShown: true,
          headerTitle: 'Cart',
          headerLargeTitleEnabled: false,
          animation: 'slide_from_right',
        }}
      />
      <Stack.Screen
        name='checkout'
        options={{
          headerShown: true,
          headerTitle: 'Checkout',
          headerLargeTitleEnabled: false,
        }}
      />
    </Stack>
  );
}
