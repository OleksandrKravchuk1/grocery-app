import { useAppTheme } from "@/src/context/ThemeContext";
import { DarkTheme, DefaultTheme, ThemeProvider } from "expo-router";
import { NativeTabs } from "expo-router/native-tabs";

// Android and web use the JavaScript tabs in _layout.tsx. Keep the routes in both files in sync.
export default function TabLayout() {
  const { colors, isDark } = useAppTheme();
  const baseTheme = isDark ? DarkTheme : DefaultTheme;

  // Without a matching navigation theme, iOS 26 flashes a white background when switching tabs.
  const navigationTheme = {
    ...baseTheme,
    colors: { ...baseTheme.colors, background: colors.screen },
  };

  // Screens set their own scroll insets (see useInsets), so the automatic ones are
  // disabled: they would add the header height a second time.
  return (
    <ThemeProvider value={navigationTheme}>
      <NativeTabs tintColor={colors.accent} disableTransparentOnScrollEdge>
        <NativeTabs.Trigger name="home" disableAutomaticContentInsets>
          <NativeTabs.Trigger.Icon sf={{ default: "house", selected: "house.fill" }} />
          <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="favourite" disableAutomaticContentInsets>
          <NativeTabs.Trigger.Icon sf={{ default: "heart", selected: "heart.fill" }} />
          <NativeTabs.Trigger.Label>Favourite</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="profile" disableAutomaticContentInsets>
          <NativeTabs.Trigger.Icon sf={{ default: "person", selected: "person.fill" }} />
          <NativeTabs.Trigger.Label>Profile</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>
        {/* With automatic activation, cancelling the search returns to the previous tab. */}
        <NativeTabs.Trigger
          name="search"
          role="search"
          disableAutomaticSearchActivation
          disableAutomaticContentInsets
        >
          <NativeTabs.Trigger.Icon sf="magnifyingglass" />
          <NativeTabs.Trigger.Label>Search</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>
      </NativeTabs>
    </ThemeProvider>
  );
}
