import { useAppTheme } from "@/src/context/ThemeContext";
import { useCardForm } from "@/src/features/payment/hooks/useCardForm";
import type { AddCardFormProps } from "@/src/features/payment/types/paymentTypes";
import { CardTextRow } from "@/src/features/payment/ui/components/form/CardTextRow.ios";
import { formatCardNumber, formatCvc, formatExpiry } from "@/src/utilities/formatCard";
import { Button, Form, Section, Text, Toggle } from "@expo/ui/swift-ui";
import {
  autocorrectionDisabled,
  bold,
  disabled,
  foregroundStyle,
  frame,
  keyboardType,
  scrollDismissesKeyboard,
  textContentType,
  textInputAutocapitalization,
} from "@expo/ui/swift-ui/modifiers";

export function AddCardForm({ onSaved, onCancel }: AddCardFormProps) {
  const { colors: theme } = useAppTheme();
  const { form, isSubmitting, submitError } = useCardForm(onSaved);

  return (
    <Form modifiers={[scrollDismissesKeyboard("interactively")]}>
      <Section title="New card">
        <form.Field name="cardholderName">
          {(field) => (
            <CardTextRow
              label="Cardholder name"
              placeholder="Cardholder name"
              error={field.state.meta.errors[0]?.message}
              onChange={field.handleChange}
              modifiers={[
                textContentType("creditCardName"),
                textInputAutocapitalization("words"),
                autocorrectionDisabled(),
              ]}
            />
          )}
        </form.Field>
        <form.Field name="cardNumber">
          {(field) => (
            <CardTextRow
              label="Card number"
              placeholder="Card number"
              error={field.state.meta.errors[0]?.message}
              onChange={field.handleChange}
              format={formatCardNumber}
              modifiers={[keyboardType("numeric"), textContentType("creditCardNumber")]}
            />
          )}
        </form.Field>
        <form.Field name="expiryDate">
          {(field) => (
            <CardTextRow
              label="Expiry date"
              placeholder="Expiry date (MM/YY)"
              error={field.state.meta.errors[0]?.message}
              onChange={field.handleChange}
              format={formatExpiry}
              modifiers={[keyboardType("numeric"), textContentType("creditCardExpiration")]}
            />
          )}
        </form.Field>
        <form.Field name="cvv">
          {(field) => (
            <CardTextRow
              label="CVV"
              placeholder="CVV"
              error={field.state.meta.errors[0]?.message}
              onChange={field.handleChange}
              format={formatCvc}
              secure
              modifiers={[keyboardType("numeric"), textContentType("creditCardSecurityCode")]}
            />
          )}
        </form.Field>
      </Section>

      <Section>
        <form.Field name="isDefault">
          {(field) => (
            <Toggle
              label="Set as default card"
              isOn={field.state.value}
              onIsOnChange={field.handleChange}
            />
          )}
        </form.Field>
      </Section>

      <Section>
        {submitError ? <Text modifiers={[foregroundStyle(theme.danger)]}>{submitError}</Text> : null}
        <Button onPress={() => void form.handleSubmit()} modifiers={[disabled(isSubmitting)]}>
          <Text modifiers={[bold(), frame({ maxWidth: Infinity })]}>
            {isSubmitting ? "Saving…" : "Save Card"}
          </Text>
        </Button>
        <Button onPress={onCancel} modifiers={[disabled(isSubmitting)]}>
          <Text modifiers={[frame({ maxWidth: Infinity })]}>Cancel</Text>
        </Button>
      </Section>
    </Form>
  );
}
