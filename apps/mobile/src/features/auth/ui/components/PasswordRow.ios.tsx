import { useAppTheme } from "@/src/context/ThemeContext";
import { SecureField, Text, VStack } from "@expo/ui/swift-ui";
import {
  accessibilityLabel,
  font,
  foregroundStyle,
  onSubmit,
  submitLabel,
  textContentType,
} from "@expo/ui/swift-ui/modifiers";

type Props = {
  error?: string;
  onChange: (password: string) => void;
  onSubmitPassword: () => void;
};

export function PasswordRow({ error, onChange, onSubmitPassword }: Props) {
  const { colors: theme } = useAppTheme();

  return (
    <VStack alignment="leading" spacing={4}>
      <SecureField
        placeholder="Password"
        onTextChange={onChange}
        modifiers={[
          accessibilityLabel("Password"),
          textContentType("password"),
          submitLabel("go"),
          onSubmit(onSubmitPassword),
        ]}
      />
      {error ? (
        <Text modifiers={[font({ textStyle: "caption" }), foregroundStyle(theme.danger)]}>{error}</Text>
      ) : null}
    </VStack>
  );
}
