import { useAppTheme } from "@/src/context/ThemeContext";
import { FaqList } from "@/src/features/support/ui/components/faq/FaqList";
import { ContactForm } from "@/src/features/support/ui/components/form/ContactForm";
import { ScrollView, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function SupportView() {
  const { colors: theme } = useAppTheme();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={{ backgroundColor: theme.screen }}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + 56, paddingBottom: insets.bottom + 24 },
      ]}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <FaqList />
      <ContactForm />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 16,
    gap: 16,
  },
});
