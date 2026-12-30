import { useAuth } from "@/src/features/auth/context/AuthContext";
import { useSignOut } from "@/src/features/auth/hooks/useSignOut";
import { useFavoriteProducts } from "@/src/features/favorites/hooks/useFavoriteProducts";
import { useOrders } from "@/src/features/order/hooks/useOrders";
import { useProfile } from "@/src/features/profile/hooks/useProfile";
import { Alert } from "react-native";

export function useProfileOverview() {
  const { user } = useAuth();
  const signOut = useSignOut();
  const { profileDefaults } = useProfile();
  const { favoriteIds } = useFavoriteProducts();
  const { data: orders = [] } = useOrders();

  const totalSpent = orders.reduce(
    (sum: number, order: any) => sum + parseFloat(order.total_price ?? 0),
    0,
  );

  const confirmSignOut = () => {
    Alert.alert("Sign out", "Are you sure you want to sign out?", [
      { text: "Cancel", style: "cancel" },
      { text: "Sign out", style: "destructive", onPress: () => void signOut() },
    ]);
  };

  return {
    firstName: profileDefaults.firstName,
    lastName: profileDefaults.lastName,
    email: user?.email ?? "",
    ordersCount: orders.length,
    favouritesCount: favoriteIds.length,
    totalSpent,
    confirmSignOut,
  };
}