import { useAppTheme } from "@/src/context/ThemeContext";
import { useSettings } from "@/src/features/settings/hooks/useSettings";
import { Form, Host, Label, LabeledContent, Picker, Section, Text, Toggle } from "@expo/ui/swift-ui";
import { pickerStyle, tag } from "@expo/ui/swift-ui/modifiers";
import { THEME_OPTIONS } from "@/src/features/settings/constants/settings";

function Footer({ text }: { text: string }) {
  return (
    <Text>
      {text}
    </Text>
  );
}

export function SettingsView() {
  const { colors: theme, isDark } = useAppTheme();
  const {
    themeMode,
    setThemeMode,
    notificationsEnabled,
    toggleNotifications,
    appVersion,
    buildNumber,
  } = useSettings();

  return (
    <Host style={{ flex: 1 }} colorScheme={isDark ? "dark" : "light"} seedColor={theme.accent}>
      <Form>
        <Section title="Appearance" footer={<Footer text="Choose how Grabber looks to you" />}>
          <Picker
            label="Theme"
            selection={themeMode}
            onSelectionChange={setThemeMode}
            modifiers={[pickerStyle("segmented")]}
          >
            {THEME_OPTIONS.map((option) => (
              <Text key={option.value} modifiers={[tag(option.value)]}>
                {option.label}
              </Text>
            ))}
          </Picker>
        </Section>

        <Section title="Notifications" footer={<Footer text="Get updates about your orders" />}>
          <Toggle
            label="Push Notifications"
            systemImage="bell"
            isOn={notificationsEnabled}
            onIsOnChange={toggleNotifications}
          />
        </Section>

        <Section title="Language">
          <LabeledContent label={<Label title="App Language" systemImage="globe" />}>
            <Text>English</Text>
          </LabeledContent>
        </Section>

        <Section title="About">
          <LabeledContent label="Version">
            <Text>{appVersion}</Text>
          </LabeledContent>
          <LabeledContent label="Build">
            <Text>{buildNumber}</Text>
          </LabeledContent>
        </Section>
      </Form>
    </Host>
  )
}