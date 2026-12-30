import { useAppTheme } from "@/src/context/ThemeContext";
import { Text, TextField, useNativeState, VStack } from "@expo/ui/swift-ui";
import { accessibilityLabel, font, foregroundStyle } from "@expo/ui/swift-ui/modifiers";
import type { ComponentProps } from "react";

type Props = Pick<ComponentProps<typeof TextField>, "axis" | "modifiers"> & {
  label: string;
  placeholder?: string;
  initialValue?: string;
  error?: string;
  onChange: (value: string) => void;
};

export function TextRow({
  label,
  placeholder = label,
  initialValue = "",
  error,
  onChange,
  axis,
  modifiers = [],
}: Props) {
  const { colors: theme } = useAppTheme();
  const text = useNativeState(initialValue);

  return (
    <VStack alignment="leading" spacing={4}>
      <TextField
        text={text}
        placeholder={placeholder}
        axis={axis}
        onTextChange={onChange}
        modifiers={[accessibilityLabel(label), ...modifiers]}
      />
      {error ? (
        <Text modifiers={[font({ textStyle: "caption" }), foregroundStyle(theme.danger)]}>{error}</Text>
      ) : null}
    </VStack>
  );
}
