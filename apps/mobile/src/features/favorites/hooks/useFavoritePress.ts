import { useAuth } from "@/src/features/auth/context/AuthContext";
import { Alert } from "react-native";

/** Favourites are saved in the account, so a signed-out user is asked to sign in first. */
export function useFavoritePress(onToggle?: () => void) {
  const { user } = useAuth();

  return () => {
    if (!user) {
      Alert.alert(
        "Sign In Required",
        "You must be signed in to add items to your favorites."
      );
      return;
    }
    onToggle?.();
  };
}
