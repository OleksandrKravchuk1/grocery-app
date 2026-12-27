import { useAppTheme } from "@/src/context/ThemeContext";
import { legacyHeaderBlur } from "@/src/utilities/headerBlur";
import {Stack} from "expo-router";

export default function SearchLayout() {
    const { isDark } = useAppTheme();
    return (
        <Stack
            screenOptions={{
                headerShown: true,
                headerLargeTitle: true,
                headerTransparent: true,
                headerTintColor: isDark ? 'white' : 'black',
                headerBlurEffect: legacyHeaderBlur(isDark ? 'systemChromeMaterial' : 'light'),
            }}
        >
            <Stack.Screen
                name="index"
                options={{
                    headerTitle: "Search",
                }}
            />
        </Stack>
    );
}
