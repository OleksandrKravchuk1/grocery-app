import { useAppTheme } from "@/src/context/ThemeContext";
import type { PaymentCard } from "@/src/features/payment/types/paymentTypes";
import { getBrandLabel } from "@/src/features/payment/utils/cardFace";
import { Button, HStack, Image, Menu, Spacer, SwipeActions, Text, VStack } from "@expo/ui/swift-ui";
import {
  accessibilityElement,
  accessibilityLabel,
  font,
  foregroundStyle,
  tint,
} from "@expo/ui/swift-ui/modifiers";

type Props = {
  card: PaymentCard;
  onDelete: () => void;
  onSetDefault: () => void;
};

export function SavedCardRow({ card, onDelete, onSetDefault }: Props) {
  const { colors: theme } = useAppTheme();
  const title = `${getBrandLabel(card.brand)} •••• ${card.cardNumber.slice(-4)}`;
  const details = card.isDefault ? `Default · Expires ${card.expiryDate}` : `Expires ${card.expiryDate}`;

  return (
    <SwipeActions>
      <HStack spacing={12}>
        <HStack spacing={12} modifiers={[accessibilityElement("combine")]}>
          <Image systemName="creditcard.fill" color={card.isDefault ? theme.accent : theme.muted} />
          <VStack alignment="leading" spacing={2}>
            <Text>{title}</Text>
            <Text modifiers={[font({ textStyle: "subheadline" }), foregroundStyle(theme.muted)]}>
              {details}
            </Text>
          </VStack>
        </HStack>
        <Spacer />
        <Menu
          label={<Image systemName="ellipsis.circle" color={theme.accent} />}
          modifiers={[accessibilityLabel(`Actions for ${title}`)]}
        >
          {card.isDefault ? null : (
            <Button label="Use as Default" systemImage="checkmark.circle" onPress={onSetDefault} />
          )}
          <Button role="destructive" label="Delete" systemImage="trash" onPress={onDelete} />
        </Menu>
      </HStack>
      <SwipeActions.Actions allowsFullSwipe={false}>
        <Button label="Delete" systemImage="trash" onPress={onDelete} modifiers={[tint(theme.danger)]} />
      </SwipeActions.Actions>
    </SwipeActions>
  );
}
