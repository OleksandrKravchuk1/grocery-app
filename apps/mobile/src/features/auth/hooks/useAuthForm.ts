import { authFormSchema, newPasswordSchema } from "@/src/features/auth/schemas/auth";
import { signIn, signUp } from "@/src/features/auth/services/auth";
import { useForm, useStore } from "@tanstack/react-form";
import { Alert } from "react-native";

type SubmitMeta = {
  action: "signIn" | "signUp"
};

const defaultMeta: SubmitMeta = { action: "signIn" };

export function useAuthForm() {
  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    onSubmitMeta: defaultMeta,
    validators: {
      onSubmit: authFormSchema,
    },
    onSubmit: async ({ value, meta }) => {
      const isSignUp = meta.action === "signUp";

      if (isSignUp) {
        const password = newPasswordSchema.safeParse(value.password);
        if (!password.success) {
          Alert.alert("Choose a stronger password", password.error.issues[0].message);
          return;
        }
      }

      try {
        if (isSignUp) {
          const { session } = await signUp(value);
          if (!session) {
            Alert.alert("Check your inbox", "Please verify your email before signing in.");
          }
        } else {
          await signIn(value);
        }
      } catch (error) {
        Alert.alert(
          isSignUp ? "Sign up failed" : "Sign in failed",
          error instanceof Error ? error.message : "Something went wrong! Please try again.",
        );
      }
    },
  });

  const isSubmitting = useStore(form.store, (state) => state.isSubmitting);

  return {
    form,
    handleSignIn: () => form.handleSubmit({ action: "signIn" }),
    handleSignUp: () => form.handleSubmit({ action: "signUp" }),
    isSubmitting,
  };
}
