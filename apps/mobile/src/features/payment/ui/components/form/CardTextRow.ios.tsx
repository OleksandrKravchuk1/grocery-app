import { useAppTheme } from "@/src/context/ThemeContext";
import { SecureField, Text, TextField, useNativeState, VStack } from "@expo/ui/swift-ui";
import { accessibilityLabel, font, foregroundStyle } from "@expo/ui/swift-ui/modifiers";
import type { ComponentProps } from "react";
import { scheduleOnRN } from "react-native-worklets";

type Props = {
  label: string;
  placeholder: string;
  error?: string;
  onChange: (value: string) => void;
  /** Must be a worklet: it runs on the UI thread while the user types. */
  format?: (value: string) => string;
  secure?: boolean;
  modifiers?: ComponentProps<typeof TextField>["modifiers"];
};

export function CardTextRow({
  label,
  placeholder,
  error,
  onChange,
  format,
  secure = false,
  modifiers = [],
}: Props) {
  const { colors: theme } = useAppTheme();
  const text = useNativeState("");
  const Field = secure ? SecureField : TextField;

  return (
    <VStack alignment="leading" spacing={4}>
      <Field
        text={text}
        placeholder={placeholder}
        onTextChange={(value) => {
          "worklet";
          const formatted = format ? format(value) : value;
          if (formatted !== value) text.set(formatted);
          scheduleOnRN(onChange, formatted);
        }}
        modifiers={[accessibilityLabel(label), ...modifiers]}
      />
      {error ? (
        <Text modifiers={[font({ textStyle: "caption" }), foregroundStyle(theme.danger)]}>{error}</Text>
      ) : null}
    </VStack>
  );
}
