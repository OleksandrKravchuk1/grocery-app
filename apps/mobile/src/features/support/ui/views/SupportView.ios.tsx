import { useAppTheme } from "@/src/context/ThemeContext";
import { FaqList } from "@/src/features/support/ui/components/faq/FaqList.ios";
import { ContactForm } from "@/src/features/support/ui/components/form/ContactForm.ios";
import { Form, Host } from "@expo/ui/swift-ui";
import { scrollDismissesKeyboard } from "@expo/ui/swift-ui/modifiers";

export function SupportView() {
  const { colors: theme, isDark } = useAppTheme();

  return (
    <Host style={{ flex: 1 }} colorScheme={isDark ? "dark" : "light"} seedColor={theme.accent}>
      <Form modifiers={[scrollDismissesKeyboard("interactively")]}>
        <FaqList />
        <ContactForm />
      </Form>
    </Host>
  );
}
