import { ErrorView } from "@/src/components/feedback/ErrorView";
import { LoadingView } from "@/src/components/feedback/LoadingView";
import { useProfile } from "@/src/features/profile/hooks/useProfile";
import { ProfileEditForm } from "@/src/features/profile/ui/components/form/ProfileEditForm.ios";

export function EditProfileView() {
  const { isLoading, isError, refetch } = useProfile();

  // Saving an empty form over a profile that failed to load would erase it.
  if (isLoading) return <LoadingView accessibilityLabel="Loading profile" />;
  if (isError) return <ErrorView message="Failed to load your profile." onRetry={refetch} />;

  // Mounted only with loaded data: the native fields read their values once.
  return <ProfileEditForm />;
}
