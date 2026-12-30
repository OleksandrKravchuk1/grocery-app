import { usePaymentMethods } from "@/src/features/payment/hooks/usePaymentMethods";
import { cardFormSchema, type CardFormValues } from "@/src/features/payment/schemas/cardSchema";
import { useForm, useStore } from "@tanstack/react-form";
import { useState } from "react";

const EMPTY_CARD: CardFormValues = {
  cardholderName: "",
  cardNumber: "",
  expiryDate: "",
  cvv: "",
  isDefault: false,
};

export function useCardForm(onSaved: () => void) {
  const { addCard } = usePaymentMethods();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const form = useForm({
    defaultValues: EMPTY_CARD,
    validators: {
      onSubmit: cardFormSchema,
    },
    onSubmit: async ({ value }) => {
      setSubmitError(null);
      try {
        await addCard(value);
        onSaved();
      } catch {
        setSubmitError("Could not save the card. Please try again.");
      }
    },
  });

  const isSubmitting = useStore(form.store, (state) => state.isSubmitting);

  return { form, isSubmitting, submitError };
}
