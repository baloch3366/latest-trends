"use client";

import { useState } from "react";
import { toast } from "sonner";
import { retryPayment } from "@/app/actions/payment-actions";

export default function PayAgainButton({
  orderId,
  paymentMethod,
}: {
  orderId: string;
  paymentMethod: string;
}) {
  const [isLoading, setIsLoading] = useState(false);

  async function handlePayAgain() {
    setIsLoading(true);
    try {
      const result = await retryPayment(orderId, paymentMethod);

      if (result.method === "stripe") {
        window.location.href = result.url;
        return;
      }

      if (result.method === "paypal") {
        window.location.href = result.approvalUrl;
        return;
      }

      if (result.method === "jazzcash") {
        window.location.href = result.paymentUrl;
        return;
      }

     
      setIsLoading(false);
    } catch (err) {
      console.error(err);
      toast.error("Couldn't start payment. Please try again.");
      setIsLoading(false);
    }
  }

  return (
    <button
      onClick={handlePayAgain}
      disabled={isLoading}
      className="mt-5 bg-blue-600 text-white px-5 py-2 rounded disabled:opacity-60"
    >
      {isLoading ? "Redirecting..." : "Pay Again"}
    </button>
  );
}