import { palette } from "@/src/constants/colors";
import { useAppTheme } from "@/src/context/ThemeContext";
import { legacyHeaderBlur } from "@/src/lib/headerBlur";
import {Stack} from "expo-router";

export default function SearchLayout() {
    const { isDark } = useAppTheme();
    return (
        <Stack
            screenOptions={{
                headerShown: true,
                headerLargeTitle: true,
                headerTransparent: true,
                headerTintColor: isDark ? palette.white : palette.black,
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
