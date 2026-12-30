import { useAppTheme } from "@/src/context/ThemeContext";
import { Button, Host, HStack, Image, List, Section, Spacer, Text } from "@expo/ui/swift-ui";
import { accessibilityHidden, foregroundStyle } from "@expo/ui/swift-ui/modifiers";

type Props = {
  searches: string[];
  onSelect: (search: string) => void;
  onClear: () => void;
};

export function RecentSearches({ searches, onSelect, onClear }: Props) {
  const { colors: theme, isDark } = useAppTheme();

  return (
    <Host style={{ flex: 1 }} colorScheme={isDark ? "dark" : "light"} seedColor={theme.accent}>
      <List>
        <Section title="Recent">
          {searches.map((search) => (
            <Button key={search} onPress={() => onSelect(search)}>
              <HStack spacing={12}>
                <Image
                  systemName="clock.arrow.circlepath"
                  color={theme.muted}
                  modifiers={[accessibilityHidden()]}
                />
                <Text modifiers={[foregroundStyle(theme.text)]}>{search}</Text>
                <Spacer />
              </HStack>
            </Button>
          ))}
        </Section>
        <Section>
          <Button role="destructive" label="Clear" onPress={onClear} />
        </Section>
      </List>
    </Host>
  );
}
