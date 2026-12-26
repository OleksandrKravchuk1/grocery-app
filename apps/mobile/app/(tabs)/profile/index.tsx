import Auth from "@/src/features/auth/components/Auth";
import { SignOutButton } from "@/src/components/ui/button/SignOutButton";
import { ErrorView } from "@/src/components/ui/view/ErrorView";
import { useAppTheme } from "@/src/context/ThemeContext";
import { useSignOut } from "@/src/features/auth/hooks/useSignOut";
import { View } from "react-native";
import { LoadingView } from "@/components/ui/view/LoadingView";
import { useAuth } from "@/src/features/auth/context/AuthContext";
import { useProfile } from "@/src/features/profile/hooks/useProfile";
import { ProfileScreen } from "@/src/features/profile/components/ProfileScreen";

export default function ProfileRoute() {
  const { session } = useAuth();
  const { isLoading, isError, refetch } = useProfile();
  const { colors: theme } = useAppTheme();
  const signOut = useSignOut();

  if (!session) return <Auth />;
  if (isError) {
    return (
      <View style={{ flex: 1, padding: 16, backgroundColor: theme.screen }}>
        <ErrorView message="Failed to load your profile." onRetry={refetch} />
        <SignOutButton onPress={signOut} />
      </View>
    );
  }
  if (isLoading) return <LoadingView />;

  return <ProfileScreen />;
}