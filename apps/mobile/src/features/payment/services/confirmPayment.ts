import { confirmOrderPayment } from "@/src/features/payment/api/stripe";

const RETRY_DELAYS_MS = [1000, 2000, 4000];

export async function confirmPayment(orderId: number, paymentIntentId: string): Promise<boolean> {
  for (let attempt = 0; ; attempt++) {
    try {
      await confirmOrderPayment(orderId, paymentIntentId);
      return true;
    } catch (error) {
      if (attempt >= RETRY_DELAYS_MS.length) {
        console.error(`Failed to confirm payment for order ${orderId}:`, error);
        return false;
      }
      await new Promise((resolve) => setTimeout(resolve, RETRY_DELAYS_MS[attempt]));
    }
  }
}
