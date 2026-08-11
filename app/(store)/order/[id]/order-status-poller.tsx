"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";


export default function OrderStatusPoller({ orderId }: { orderId: string }) {
  const router = useRouter();
  const attemptsRef = useRef(0);
  const MAX_ATTEMPTS = 10; // ~30 seconds at 3s intervals

  useEffect(() => {
    const interval = setInterval(() => {
      attemptsRef.current += 1;
      if (attemptsRef.current > MAX_ATTEMPTS) {
        clearInterval(interval);
        return;
      }
      router.refresh();
    }, 3000);

    return () => clearInterval(interval);
  }, [router, orderId]);

  return null;
}