import { useAppTheme } from "@/src/context/ThemeContext";
import type { SavedCardsProps } from "@/src/features/payment/types/paymentTypes";
import { SavedCardRow } from "@/src/features/payment/ui/components/cards/SavedCardRow.ios";
import { Section, Text } from "@expo/ui/swift-ui";
import { foregroundStyle } from "@expo/ui/swift-ui/modifiers";

export function SavedCards({ cards, onDelete, onSetDefault }: SavedCardsProps) {
  const { colors: theme } = useAppTheme();

  return (
    <Section title="Saved cards">
      {cards.length === 0 ? (
        <Text modifiers={[foregroundStyle(theme.muted)]}>No saved cards</Text>
      ) : (
        cards.map((card) => (
          <SavedCardRow
            key={card.id}
            card={card}
            onDelete={() => onDelete(card)}
            onSetDefault={() => onSetDefault(card.id)}
          />
        ))
      )}
    </Section>
  );
}
