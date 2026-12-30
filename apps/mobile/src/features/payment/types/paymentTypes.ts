export type CardBrand = 'visa' | 'mastercard' | 'amex' | 'discover' | 'unknown';

export interface PaymentCard {
  id: string;
  cardholderName: string;
  cardNumber: string;
  expiryDate: string; // MM/YY
  cvv: string;
  brand: CardBrand;
  isDefault: boolean;
}

export interface PaymentPreferences {
  useApplePay: boolean;
  useGooglePay: boolean;
  useCashOnDelivery: boolean;
}

export interface CreditCardViewProps {
  cardholderName: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  brand: CardBrand;
  flipped: boolean;
}

export interface AddCardFormProps {
  onSaved: () => void;
  onCancel: () => void;
}

export interface SavedCardsProps {
  cards: PaymentCard[];
  onDelete: (card: PaymentCard) => void;
  onSetDefault: (id: string) => void;
}

export interface PaymentOptionsProps {
  preferences: PaymentPreferences;
  onChange: (prefs: Partial<PaymentPreferences>) => void;
}
