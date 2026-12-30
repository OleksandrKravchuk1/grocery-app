import { TextRow } from "@/src/components/form/TextRow.ios";
import { useAppTheme } from "@/src/context/ThemeContext";
import { useAuthForm } from "@/src/features/auth/hooks/useAuthForm";
import { AuthButtons } from "@/src/features/auth/ui/components/AuthButtons.ios";
import { AuthHeader } from "@/src/features/auth/ui/components/AuthHeader.ios";
import { PasswordRow } from "@/src/features/auth/ui/components/PasswordRow.ios";
import { Form, Host, Section, Text } from "@expo/ui/swift-ui";
import {
  autocorrectionDisabled,
  keyboardType,
  scrollDismissesKeyboard,
  textContentType,
  textInputAutocapitalization,
} from "@expo/ui/swift-ui/modifiers";

export function AuthView() {
  const { colors: theme, isDark } = useAppTheme();
  const { form, handleSignIn, handleSignUp, isSubmitting } = useAuthForm();

  return (
    <Host style={{ flex: 1 }} colorScheme={isDark ? "dark" : "light"} seedColor={theme.accent}>
      <Form modifiers={[scrollDismissesKeyboard("interactively")]}>
        <Section>
          <AuthHeader />
        </Section>

        <Section
          footer={
            <Text>
              A new account needs a password of 8 to 32 characters with an uppercase letter, a number
              and a special character.
            </Text>
          }
        >
          <form.Field name="email">
            {(field) => (
              <TextRow
                label="Email"
                error={field.state.meta.errors[0]?.message}
                onChange={field.handleChange}
                modifiers={[
                  keyboardType("email-address"),
                  textContentType("username"),
                  textInputAutocapitalization("never"),
                  autocorrectionDisabled(),
                ]}
              />
            )}
          </form.Field>
          <form.Field name="password">
            {(field) => (
              <PasswordRow
                error={field.state.meta.errors[0]?.message}
                onChange={field.handleChange}
                onSubmitPassword={() => {
                  if (!isSubmitting) void handleSignIn();
                }}
              />
            )}
          </form.Field>
        </Section>

        <Section>
          <AuthButtons
            isSubmitting={isSubmitting}
            onSignIn={() => void handleSignIn()}
            onSignUp={() => void handleSignUp()}
          />
        </Section>
      </Form>
    </Host>
  );
}
