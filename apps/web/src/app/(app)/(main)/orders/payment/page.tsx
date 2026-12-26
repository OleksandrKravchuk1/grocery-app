import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ROUTES } from "@/constants/routes";
import { PaymentConfirmationView } from "@/features/order/components/PaymentConfirmationView";

export const metadata: Metadata = {
  title: "Payment | Grabber",
};

interface PaymentPageProps {
  searchParams: Promise<{ order_id?: string; session_id?: string }>;
}

export default async function PaymentPage({ searchParams }: PaymentPageProps) {
  const { order_id, session_id } = await searchParams;
  const orderId = Number(order_id);

  if (!Number.isInteger(orderId) || orderId <= 0 || !session_id) {
    redirect(ROUTES.orders.root);
  }

  return <PaymentConfirmationView orderId={orderId} sessionId={session_id} />;
}
