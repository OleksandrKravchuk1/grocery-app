import { useAppTheme } from "@/src/context/ThemeContext";
import { Text, TextField, useNativeState, VStack } from "@expo/ui/swift-ui";
import { accessibilityLabel, font, foregroundStyle } from "@expo/ui/swift-ui/modifiers";
import type { ComponentProps } from "react";

type Props = {
  label: string;
  initialValue: string;
  error?: string;
  onChange: (value: string) => void;
  modifiers?: ComponentProps<typeof TextField>["modifiers"];
};

export function ProfileTextRow({ label, initialValue, error, onChange, modifiers = [] }: Props) {
  const { colors: theme } = useAppTheme();
  // The native field owns its text, so the value is passed only once.
  const text = useNativeState(initialValue);

  return (
    <VStack alignment="leading" spacing={4}>
      <TextField
        text={text}
        placeholder={label}
        onTextChange={onChange}
        modifiers={[accessibilityLabel(label), ...modifiers]}
      />
      {error ? (
        <Text modifiers={[font({ textStyle: "caption" }), foregroundStyle(theme.danger)]}>{error}</Text>
      ) : null}
    </VStack>
  );
}
