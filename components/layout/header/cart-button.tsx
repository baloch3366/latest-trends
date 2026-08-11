
"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";

import { useCartStore } from "@/hooks/use-cart-store";
import useIsMounted from "@/hooks/use-is-mounted";

export default function CartButton() {
  const isMounted = useIsMounted();
  const { items } = useCartStore();

  const totalItems = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <Link
      href="/cart"
      className="
        relative
        flex
        items-center
        gap-3
        rounded-full
        border
        border-gray-200
        px-4
        py-2
        transition
        hover:border-indigo-500
        hover:bg-gray-50
      "
    >
      <div className="relative">
        <ShoppingBag className="h-6 w-6 text-gray-700" />

        {isMounted && totalItems > 0 && (
          <span
            className="
              absolute
              -right-2
              -top-2
              flex
              h-5
              min-w-[20px]
              items-center
              justify-center
              rounded-full
              bg-indigo-600
              px-1
              text-[11px]
              font-semibold
              text-white
            "
          >
            {totalItems > 99 ? "99+" : totalItems}
          </span>
        )}
      </div>

      <div className="hidden md:flex flex-col leading-none">
        <span className="text-xs text-gray-500">
          Shopping
        </span>

        <span className="font-medium">
          Cart
        </span>
      </div>
    </Link>
  );
}