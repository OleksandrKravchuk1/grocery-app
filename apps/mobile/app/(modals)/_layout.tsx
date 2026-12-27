import { useAppTheme } from "@/src/context/ThemeContext";
import { legacyHeaderBlur } from "@/src/utilities/headerBlur";
import {router, Stack} from "expo-router";
import {HeaderBackButton} from "expo-router/react-navigation";

const ModalLayout = () => {
    const { isDark } = useAppTheme();

    return (
        <Stack
            screenOptions={{
                headerBlurEffect: legacyHeaderBlur(isDark ? 'systemThickMaterialDark' : 'light'),
            }}
        >
            <Stack.Screen
                name="location-picker"
                options={{
                    presentation: 'modal',
                    headerShown: true,
                    headerLargeTitle: true,
                    headerTransparent: true,
                    headerTitle: 'Location',
                    headerLeft: (props) => (
                        <HeaderBackButton
                            {...props}
                            label="Go back"
                            onPress={() => router.back()}
                            style={{right: 10}}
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
                            label="Go back"
                            onPress={() => router.back()}
                            style={{right: 10}}
                            accessibilityLabel="Go back"
                        />
                    ),
                }}
            />
        </Stack>
    )
}

export default ModalLayout;
