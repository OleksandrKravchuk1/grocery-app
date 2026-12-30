import { useProfile } from "@/src/features/profile/hooks/useProfile";
import { profileFormSchema } from "@/src/features/profile/schemas/profileSchema";
import { useForm } from "@tanstack/react-form";
import { router } from "expo-router";

export function useProfileForm() {
  const { profileDefaults, isLoading, isError, refetch, isSaving, saveProfile } = useProfile();

  // The form takes new defaults by itself until the user starts typing.
  const form = useForm({
    defaultValues: profileDefaults,
    validators: {
      onSubmit: profileFormSchema,
    },
    onSubmit: async ({ value }) => {
      await saveProfile(value);
      router.back();
    },
  });

  return {
    form,
    isLoading,
    isError,
    refetch,
    isSaving,
  };
}
