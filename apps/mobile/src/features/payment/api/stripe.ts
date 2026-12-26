import { api } from "@/src/api/client";

type PaymentSheetParams = {
  clientSecret: string;
  paymentIntentId: string;
};

export async function createPaymentSheet(orderId: number): Promise<PaymentSheetParams> {
  const { data } = await api.post<PaymentSheetParams>(`/payments/orders/${orderId}/sheet`);
  return data;
}

export async function confirmOrderPayment(orderId: number, paymentIntentId: string): Promise<void> {
  await api.post(`/payments/orders/${orderId}/confirm`, { paymentIntentId });
}
