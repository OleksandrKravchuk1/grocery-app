import { LoadingView } from "@/src/components/feedback/LoadingView";
import { useAppTheme } from "@/src/context/ThemeContext";
import { usePaymentMethods } from "@/src/features/payment/hooks/usePaymentMethods";
import { SavedCards } from "@/src/features/payment/ui/components/cards/SavedCards.ios";
import { AddCardButton } from "@/src/features/payment/ui/components/form/AddCardButton.ios";
import { PaymentOptions } from "@/src/features/payment/ui/components/options/PaymentOptions.ios";
import { Form, Host, Section, Text } from "@expo/ui/swift-ui";
import { foregroundStyle } from "@expo/ui/swift-ui/modifiers";

export function PaymentView() {
  const { colors: theme, isDark } = useAppTheme();
  const { cards, preferences, isLoading, error, confirmRemoveCard, makeDefault, updatePreferences } =
    usePaymentMethods();

  if (isLoading) return <LoadingView />;

  return (
    <Host style={{ flex: 1 }} colorScheme={isDark ? "dark" : "light"} seedColor={theme.accent}>
      <Form>
        {error ? (
          <Section>
            <Text modifiers={[foregroundStyle(theme.danger)]}>{error}</Text>
          </Section>
        ) : null}
        <SavedCards cards={cards} onDelete={confirmRemoveCard} onSetDefault={makeDefault} />
        <Section>
          <AddCardButton />
        </Section>
        <PaymentOptions preferences={preferences} onChange={updatePreferences} />
      </Form>
    </Host>
  );
}
