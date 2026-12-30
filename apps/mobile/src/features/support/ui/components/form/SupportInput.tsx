import { useAppTheme } from "@/src/context/ThemeContext";
import { StyleSheet, Text, TextInput, type TextInputProps, View } from "react-native";

type Props = TextInputProps & {
  label: string;
  error?: string;
};

export function SupportInput({ label, error, multiline, ...inputProps }: Props) {
  const { colors: theme } = useAppTheme();

  return (
    <View style={styles.group}>
      <Text style={[styles.label, { color: theme.text }]}>{label}</Text>
      <TextInput
        {...inputProps}
        multiline={multiline}
        style={[
          styles.input,
          multiline && styles.textArea,
          { backgroundColor: theme.inputBg, borderColor: theme.inputBorder, color: theme.text },
        ]}
        placeholderTextColor={theme.muted}
        accessibilityLabel={label}
      />
      {error ? <Text style={[styles.error, { color: theme.danger }]}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  group: {
    marginBottom: 16,
  },
  label: {
    fontSize: 15,
    fontWeight: "500",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
  },
  textArea: {
    minHeight: 120,
    paddingTop: 14,
    textAlignVertical: "top",
  },
  error: {
    fontSize: 12,
    marginTop: 4,
  },
});
