import { supportFormSchema } from "@/src/features/support/schemas/supportSchema";
import { openSupportEmail } from "@/src/features/support/services/supportEmail";
import { useForm } from "@tanstack/react-form";
import { Alert } from "react-native";

export function useSupportForm() {
  return useForm({
    defaultValues: {
      subject: "",
      message: "",
    },
    validators: {
      onSubmit: supportFormSchema,
    },
    onSubmit: async ({ value }) => {
      try {
        await openSupportEmail(value);
      } catch (error) {
        Alert.alert("Email not opened", error instanceof Error ? error.message : "Please try again.");
      }
    },
  });
}
