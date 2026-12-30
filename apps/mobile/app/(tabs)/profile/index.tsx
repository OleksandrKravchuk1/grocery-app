import { AuthView } from "@/src/features/auth/ui/views/AuthView";
import { SignOutButton } from "@/src/components/ui/button/SignOutButton";
import { ErrorView } from "@/src/components/feedback/ErrorView";
import { useAppTheme } from "@/src/context/ThemeContext";
import { useSignOut } from "@/src/features/auth/hooks/useSignOut";
import { View } from "react-native";
import { LoadingView } from "@/src/components/feedback/LoadingView";
import { useAuth } from "@/src/features/auth/hooks/useAuth";
import { useProfile } from "@/src/features/profile/hooks/useProfile";
import { ProfileView } from "@/src/features/profile/ui/views/ProfileView";

export default function ProfileRoute() {
  const { session } = useAuth();
  const { isLoading, isError, refetch } = useProfile();
  const { colors: theme } = useAppTheme();
  const signOut = useSignOut();

  if (!session) return <AuthView />;
  if (isError) {
    return (
      <View style={{ flex: 1, padding: 16, backgroundColor: theme.screen }}>
        <ErrorView message="Failed to load your profile." onRetry={refetch} />
        <SignOutButton onPress={signOut} />
      </View>
    );
  }
  if (isLoading) return <LoadingView />;

  return <ProfileView />;
}