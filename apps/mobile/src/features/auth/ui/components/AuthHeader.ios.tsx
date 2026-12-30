import { useAppTheme } from "@/src/context/ThemeContext";
import { Image, Text, VStack } from "@expo/ui/swift-ui";
import {
  bold,
  font,
  foregroundStyle,
  frame,
  listRowBackground,
  padding,
} from "@expo/ui/swift-ui/modifiers";

export function AuthHeader() {
  const { colors: theme } = useAppTheme();

  return (
    <VStack
      spacing={8}
      modifiers={[
        padding({ top: 80 }),
        frame({ maxWidth: Infinity }),
        listRowBackground("clear"),
      ]}
    >
      <Image systemName="cart.fill" size={52} color={theme.accent} />
      <Text modifiers={[font({ textStyle: "title2" }), bold(), foregroundStyle(theme.text)]}>
        Welcome to Grabber
      </Text>
      <Text modifiers={[foregroundStyle(theme.muted)]}>Sign in to continue shopping</Text>
    </VStack>
  );
}
