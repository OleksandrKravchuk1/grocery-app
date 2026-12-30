import { useAppTheme } from "@/src/context/ThemeContext";
import { useAuth } from "@/src/features/auth/context/AuthContext";
import { useProfileForm } from "@/src/features/profile/hooks/useProfileForm";
import { ProfileBirthdayRow } from "@/src/features/profile/ui/components/form/ProfileBirthdayRow.ios";
import { ProfileTextRow } from "@/src/features/profile/ui/components/form/ProfileTextRow.ios";
import type { GenderOption } from "@/src/types/profile";
import { Button, Form, Host, LabeledContent, Picker, Section, Text } from "@expo/ui/swift-ui";
import {
  bold,
  disabled,
  frame,
  keyboardType,
  pickerStyle,
  scrollDismissesKeyboard,
  tag,
  textContentType,
} from "@expo/ui/swift-ui/modifiers";

const GENDER_OPTIONS: GenderOption[] = ["Male", "Female", "Other"];

export function ProfileEditForm() {
  const { colors: theme, isDark } = useAppTheme();
  const { user } = useAuth();
  const { form, isSaving } = useProfileForm();

  return (
    <Host style={{ flex: 1 }} colorScheme={isDark ? "dark" : "light"} seedColor={theme.accent}>
      <Form modifiers={[scrollDismissesKeyboard("interactively")]}>
        <Section title="Personal data">
          <form.Field name="firstName">
            {(field) => (
              <ProfileTextRow
                label="Name"
                initialValue={field.state.value}
                error={field.state.meta.errors[0]?.message}
                onChange={field.handleChange}
                modifiers={[textContentType("givenName")]}
              />
            )}
          </form.Field>
          <form.Field name="lastName">
            {(field) => (
              <ProfileTextRow
                label="Surname"
                initialValue={field.state.value}
                error={field.state.meta.errors[0]?.message}
                onChange={field.handleChange}
                modifiers={[textContentType("familyName")]}
              />
            )}
          </form.Field>
          <form.Field name="birthday">
            {(field) => (
              <ProfileBirthdayRow
                value={field.state.value}
                error={field.state.meta.errors[0]?.message}
                onChange={field.handleChange}
              />
            )}
          </form.Field>
        </Section>

        <Section title="Gender">
          <form.Field name="gender">
            {(field) => (
              <Picker
                label="Gender"
                selection={field.state.value}
                onSelectionChange={field.handleChange}
                modifiers={[pickerStyle("segmented")]}
              >
                {GENDER_OPTIONS.map((option) => (
                  <Text key={option} modifiers={[tag(option)]}>
                    {option}
                  </Text>
                ))}
              </Picker>
            )}
          </form.Field>
        </Section>

        <Section title="Contact">
          <form.Field name="phone">
            {(field) => (
              <ProfileTextRow
                label="Phone number"
                initialValue={field.state.value}
                error={field.state.meta.errors[0]?.message}
                onChange={field.handleChange}
                modifiers={[keyboardType("phone-pad"), textContentType("telephoneNumber")]}
              />
            )}
          </form.Field>
          <LabeledContent label="Email">
            <Text>{user?.email ?? ""}</Text>
          </LabeledContent>
        </Section>

        <Section>
          <Button
            onPress={() => void form.handleSubmit()}
            modifiers={[disabled(isSaving)]}
          >
            <Text modifiers={[bold(), frame({ maxWidth: Infinity })]}>{isSaving ? "Saving…" : "Save"}</Text>
          </Button>
        </Section>
      </Form>
    </Host>
  );
}
