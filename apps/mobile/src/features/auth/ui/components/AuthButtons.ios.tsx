import { Button, Text, VStack } from "@expo/ui/swift-ui";
import {
  bold,
  buttonBorderShape,
  buttonStyle,
  controlSize,
  disabled,
  frame,
  listRowBackground,
  listRowInsets,
} from "@expo/ui/swift-ui/modifiers";

type Props = {
  isSubmitting: boolean;
  onSignIn: () => void;
  onSignUp: () => void;
};

export function AuthButtons({ isSubmitting, onSignIn, onSignUp }: Props) {
  return (
    <VStack
      spacing={12}
      modifiers={[
        listRowBackground("clear"),
        listRowInsets({ top: 0, leading: 0, bottom: 0, trailing: 0 }),
        controlSize("large"),
        buttonBorderShape("capsule"),
        disabled(isSubmitting),
      ]}
    >
      <Button onPress={onSignIn} modifiers={[buttonStyle("borderedProminent")]}>
        <Text modifiers={[bold(), frame({ maxWidth: Infinity })]}>
          {isSubmitting ? "Please wait…" : "Sign In"}
        </Text>
      </Button>
      <Button onPress={onSignUp} modifiers={[buttonStyle("bordered")]}>
        <Text modifiers={[bold(), frame({ maxWidth: Infinity })]}>Create account</Text>
      </Button>
    </VStack>
  );
}
