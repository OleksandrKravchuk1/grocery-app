"use server";

import axios from "axios";
import { api } from "@/api/client";
import type {
  CreateOrderPayload,
  DeliveryStatusResponse,
  Order,
  PaymentConfirmation,
  PaymentRedirect,
} from "../types/order";

export async function getUserOrders(): Promise<Order[]> {
  try {
    const { data } = await api.get("/orders");
    return data;
  } catch (error) {
    console.error("Failed to fetch user orders:", error);
    return [];
  }
}

export async function getDeliveryStatus(
  orderId: number,
): Promise<DeliveryStatusResponse> {
  try {
    const { data } = await api.get<DeliveryStatusResponse>(
      `/deliveries/${orderId}/status`,
    );
    return data;
  } catch (error) {
    console.error(`Failed to fetch delivery status for order ${orderId}:`, error);
    return {
      status: "pending",
      location: null,
    };
  }
}

// Returned instead of thrown: Next.js hides server action errors in production.
function getErrorMessage(error: unknown, fallback: string): string {
  if (!axios.isAxiosError(error)) return fallback;
  const message = error.response?.data?.message;
  return typeof message === "string" ? message : fallback;
}

/** Saves an unpaid order and returns the Stripe page where it is paid. */
export async function startCheckout(
  payload: CreateOrderPayload,
): Promise<PaymentRedirect> {
  try {
    const { data: order } = await api.post<Order>("/orders", payload);
    const { data } = await api.post<{ url: string }>(
      `/payments/orders/${order.id}/checkout`,
    );
    return { url: data.url };
  } catch (error) {
    const message = getErrorMessage(error, "Failed to start the payment.");
    console.error("Failed to start checkout:", message);
    return { error: message };
  }
}

export async function confirmPayment(
  orderId: number,
  sessionId: string,
): Promise<PaymentConfirmation> {
  try {
    await api.post(`/payments/orders/${orderId}/confirm`, { sessionId });
    return { paid: true };
  } catch (error) {
    const message = getErrorMessage(error, "Could not check the payment.");
    console.error(`Failed to confirm payment for order ${orderId}:`, message);
    return { paid: false, error: message };
  }
}
