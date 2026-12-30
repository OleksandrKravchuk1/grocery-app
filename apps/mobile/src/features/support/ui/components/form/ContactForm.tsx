import { palette } from "@/src/constants/colors";
import { useAppTheme } from "@/src/context/ThemeContext";
import { useSupportForm } from "@/src/features/support/hooks/useSupportForm";
import { SupportCard } from "@/src/features/support/ui/components/SupportCard";
import { SupportInput } from "@/src/features/support/ui/components/form/SupportInput";
import { SymbolView } from "expo-symbols";
import { Pressable, StyleSheet, Text } from "react-native";

export function ContactForm() {
  const { colors: theme } = useAppTheme();
  const form = useSupportForm();

  return (
    <SupportCard
      icon={{ ios: "bubble.left", android: "chat" }}
      title="Contact Us"
      subtitle="Your message opens in the mail app"
    >
      <form.Field name="subject">
        {(field) => (
          <SupportInput
            label="Subject"
            value={field.state.value}
            onChangeText={field.handleChange}
            error={field.state.meta.errors[0]?.message}
            placeholder="e.g. Order issue, Account question..."
            returnKeyType="next"
          />
        )}
      </form.Field>
      <form.Field name="message">
        {(field) => (
          <SupportInput
            label="Message"
            value={field.state.value}
            onChangeText={field.handleChange}
            error={field.state.meta.errors[0]?.message}
            placeholder="Describe your issue or question in detail..."
            multiline
          />
        )}
      </form.Field>

      <Pressable
        style={[styles.button, { backgroundColor: theme.accent }]}
        onPress={() => void form.handleSubmit()}
        accessibilityRole="button"
        accessibilityLabel="Write email"
      >
        <SymbolView name={{ ios: "envelope", android: "mail" }} size={18} tintColor={palette.white} />
        <Text style={styles.buttonText}>Write Email</Text>
      </Pressable>
    </SupportCard>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
  },
  buttonText: {
    color: palette.white,
    fontSize: 16,
    fontWeight: "600",
  },
});
