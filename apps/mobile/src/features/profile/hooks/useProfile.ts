import { useAuth } from "@/src/features/auth/context/AuthContext";
import { fetchProfile, saveProfile } from "@/src/features/profile/services/profile";
import type { GenderOption, ProfileFormValues } from "@/src/types/profile";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import * as Haptics from "expo-haptics";
import { Alert } from "react-native";

export type { GenderOption, ProfileFormValues } from "@/src/types/profile";

export function toGender(value?: string | null): GenderOption {
  const normalized = value?.toLowerCase();
  if (normalized === "male") return "Male";
  if (normalized === "female") return "Female";
  return "Other";
}

export function toFormValues(profile?: {
  firstName?: string | null;
  lastName?: string | null;
  first_name?: string | null;
  last_name?: string | null;
  phone?: string | null;
  gender?: string | null;
  birthday?: Date | string | null;
}): ProfileFormValues {
  return {
    firstName: profile?.firstName ?? profile?.first_name ?? "",
    lastName: profile?.lastName ?? profile?.last_name ?? "",
    phone: profile?.phone ?? "",
    gender: toGender(profile?.gender),
    birthday: profile?.birthday
      ? new Date(profile.birthday).toISOString().slice(0, 10)
      : "",
  };
}

// One object, so that the form is not reset on every render without data.
const EMPTY_PROFILE = toFormValues();

export const profileKeys = {
  all: ["profile"] as const,
  byUser: (userId: string) => [...profileKeys.all, userId] as const,
};

export function useProfile() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: profileKeys.byUser(user?.id ?? ""),
    queryFn: () => fetchProfile(),
    enabled: !!user?.id,
    select: toFormValues,
    retry: false,
  });

  const mutation = useMutation({
    mutationFn: (values: ProfileFormValues) => saveProfile(values),
    onSuccess: () => {
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Alert.alert("Done", "Profile saved successfully");
      void queryClient.invalidateQueries({ queryKey: profileKeys.byUser(user?.id ?? "") });
    },
    onError: (error) => {
      const apiMessage = isAxiosError(error) ? error.response?.data?.message : undefined;
      const message = apiMessage || error.message || "An error occurred while saving your profile";
      Alert.alert("Error", message);
    },
  });

  return {
    profileDefaults: query.data ?? EMPTY_PROFILE,
    isLoading: query.isLoading,
    isError: query.isLoadingError,
    refetch: query.refetch,
    isSaving: mutation.isPending,
    saveProfile: mutation.mutateAsync,
  };
}
