"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { QUERY_KEYS } from "@/constants/queryKeys";
import { ROUTES } from "@/constants/routes";
import { saveStoredCart } from "@/features/cart/services/cartStorage";
import { confirmPayment } from "../services/orders";

interface PaymentConfirmationViewProps {
  orderId: number;
  sessionId: string;
}

export function PaymentConfirmationView({
  orderId,
  sessionId,
}: PaymentConfirmationViewProps) {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { mutate, data, isError } = useMutation({
    mutationFn: () => confirmPayment(orderId, sessionId),
    onSuccess: (result) => {
      if (!result.paid) return;
      saveStoredCart([]);
      queryClient.setQueryData(QUERY_KEYS.cart(), []);
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      // Replace, so that going back does not clear a new cart.
      router.replace(ROUTES.orders.root);
    },
  });

  useEffect(() => {
    mutate();
  }, [mutate]);

  const error = isError
    ? "Could not check the payment."
    : data && !data.paid
      ? data.error
      : null;

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
      {error ? (
        <div role="alert" className="flex flex-col items-center gap-4">
          <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
            Order #{orderId} is not confirmed yet
          </h1>
          <p className="max-w-md text-sm text-zinc-500 dark:text-zinc-400">
            {error} If you have already paid, do not pay again: check once more.
          </p>
          <button
            type="button"
            onClick={() => mutate()}
            className="cursor-pointer rounded-2xl bg-emerald-600 px-6 py-3 font-bold text-white hover:bg-emerald-500"
          >
            Check again
          </button>
        </div>
      ) : (
        <output className="flex flex-col items-center gap-4">
          <span className="h-8 w-8 animate-spin rounded-full border-2 border-emerald-600 border-t-transparent" />
          <p className="text-zinc-500 dark:text-zinc-400">
            Confirming your payment...
          </p>
        </output>
      )}
    </div>
  );
}
