import { useAppTheme } from "@/src/context/ThemeContext";
import { legacyHeaderBlur } from "@/src/utilities/headerBlur";
import { router, Stack } from "expo-router";
import { HeaderBackButton } from "expo-router/react-navigation";

const ModalLayout = () => {
  const { isDark } = useAppTheme();

  return (
    <Stack
      screenOptions={{
        headerTintColor: isDark ? 'white' : 'black',
        headerUserInterfaceStyle: isDark ? 'dark' : 'light',
        headerBlurEffect: legacyHeaderBlur(isDark ? 'systemThickMaterialDark' : 'light'),
      }}
    >
      <Stack.Screen
        name="location-picker"
        options={{
          headerShown: true,
          headerLargeTitle: false,
          headerTransparent: true,
          headerTitle: 'Location',
          // iOS only: replaces headerLeft there.
          unstable_headerLeftItems: () => [
            {
              type: 'button',
              label: 'Close',
              icon: { type: 'sfSymbol', name: 'xmark' },
              onPress: () => router.back(),
            },
          ],
          headerLeft: (props) => (
            <HeaderBackButton
              {...props}
              label="Go back"
              onPress={() => router.back()}
              accessibilityLabel="Go back"
            />
          ),
        }}
      />
      <Stack.Screen
        name="search-filters"
        options={{
          presentation: 'modal',
          headerShown: true,
          headerLargeTitle: false,
          headerTransparent: true,
          headerTitle: 'Filters',
          headerLeft: (props) => (
            <HeaderBackButton
              {...props}
              label="Back"
              onPress={() => router.back()}
              accessibilityLabel="Go back"
            />
          ),
        }}
      />
    </Stack>
  )
}

export default ModalLayout;
