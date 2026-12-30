import { TextRow } from "@/src/components/form/TextRow.ios";
import { useAppTheme } from "@/src/context/ThemeContext";
import { Button, HStack, Image, Section, Spacer, Text } from "@expo/ui/swift-ui";
import { foregroundStyle, lineLimit } from "@expo/ui/swift-ui/modifiers";

type Props = {
  address: string | null;
  details: string;
  onChoose: () => void;
  onDetailsChange: (details: string) => void;
};

export function CheckoutAddress({ address, details, onChoose, onDetailsChange }: Props) {
  const { colors: theme } = useAppTheme();

  if (!address) {
    return (
      <Section title="Address">
        <Button label="Choose delivery address" systemImage="mappin.and.ellipse" onPress={onChoose} />
      </Section>
    );
  }

  return (
    <Section title="Address">
      <Button onPress={onChoose}>
        <HStack spacing={12}>
          <Image systemName="mappin.and.ellipse" color={theme.accent} />
          <Text modifiers={[lineLimit(3), foregroundStyle(theme.text)]}>{address}</Text>
          <Spacer />
          <Image systemName="chevron.right" size={13} color={theme.muted} />
        </HStack>
      </Button>
      {/* The native field keeps its own text, so a new address needs a new field. */}
      <TextRow
        key={address}
        label="Apartment, entrance, floor"
        initialValue={details}
        onChange={onDetailsChange}
      />
    </Section>
  );
}
