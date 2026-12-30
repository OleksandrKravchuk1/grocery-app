import { SplashScreenView } from "@/src/components/SplashScreenView";
import { OfflineBanner } from "@/src/components/feedback/OfflineBanner";
import { LocationProvider } from "@/src/features/location/hooks/useLocation";
import { SearchFiltersProvider } from "@/src/features/search/hooks/useSearchFilters";
import { ThemeProvider } from "@/src/context/ThemeContext";
import { AuthProvider } from "@/src/features/auth/hooks/useAuth";
import { CartProvider } from "@/src/features/cart/hooks/useCart";
import { StripeProvider } from "@stripe/stripe-react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";
import { Platform, View } from "react-native";

void SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

export default function RootLayout() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const prepareApp = async () => {
      try {
        await SplashScreen.hideAsync();
        await new Promise(resolve => setTimeout(resolve, 3000));
      } finally {
        if (isMounted) {
          setIsReady(true);
        }
      }
    };

    void prepareApp();

    return () => {
      isMounted = false;
    };
  }, []);

  if (!isReady) {
    return <SplashScreenView />;
  }

  return (
    <StripeProvider publishableKey={process.env.EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY || ""}>
      <ThemeProvider>
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <LocationProvider>
              <CartProvider>
                <SearchFiltersProvider>
                  <View style={{ flex: 1 }}>
                    <Stack
                      screenOptions={{
                        headerShown: false,
                      }}
                    >
                      <Stack.Screen
                        name="index"
                        options={{
                          headerShown: false,
                        }}
                      />
                      <Stack.Screen
                        name="(tabs)"
                      />
                      <Stack.Screen
                        name="(modals)"
                        options={{
                          headerTitle: "modals",
                          headerLargeTitle: false,
                          headerTransparent: true,
                          headerBlurEffect: "light",
                          // The sheet is set here, because the first screen of a nested stack is always a card.
                          ...(Platform.OS === "ios" && {
                            presentation: "formSheet",
                            sheetAllowedDetents: [0.65, 1],
                            sheetGrabberVisible: true,
                          }),
                        }}
                      />
                    </Stack>
                    <OfflineBanner />
                  </View>
                </SearchFiltersProvider>
              </CartProvider>
            </LocationProvider>
          </AuthProvider>
        </QueryClientProvider>
      </ThemeProvider>
    </StripeProvider>
  );
}