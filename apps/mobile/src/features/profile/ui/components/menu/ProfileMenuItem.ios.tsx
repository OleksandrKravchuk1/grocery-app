import { useAppTheme } from "@/src/context/ThemeContext";
import { Button, HStack, Image, Label, Spacer, Text } from "@expo/ui/swift-ui";
import { accessibilityHidden, font, foregroundStyle } from "@expo/ui/swift-ui/modifiers";
import type { SFSymbol } from "expo-symbols";

type Props = {
  label: string;
  symbol: SFSymbol;
  onPress: () => void;
};

function ProfileIcon({ symbol }: { symbol: SFSymbol }) {
  const { colors: theme } = useAppTheme();
  return (
    <Image systemName={symbol} color={theme.accent} modifiers={[font({ textStyle: "callout" })]} />
  );
}

export function ProfileMenuItem({ label, symbol, onPress }: Props) {
  const { colors: theme } = useAppTheme();

  return (
    <Button onPress={onPress}>
      <HStack>
        <Label icon={<ProfileIcon symbol={symbol}/>}>
          <Text modifiers={[foregroundStyle(theme.text)]}>{label}</Text>
        </Label>
        <Spacer />
        <Image
          systemName="chevron.right"
          size={13}
          color={theme.muted}
          modifiers={[accessibilityHidden()]}
        />
      </HStack>
    </Button>
  );
}