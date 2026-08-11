"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { useCartStore } from "@/hooks/use-cart-store";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CartItem } from "@/types";
import { toast } from "sonner";

export default function CartPage() {
  const { items, itemsPrice, updateItem, removeItem, clearCart, fetchCart, isLoading } = useCartStore();
  const [isConfirmingClear, setIsConfirmingClear] = useState(false);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const handleClearCart = async () => {
    await clearCart();
    toast.success("Cart cleared");
    setIsConfirmingClear(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-50 via-white to-indigo-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your cart...</p>
        </div>
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-50 via-white to-indigo-50">
        <div className="text-center bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl max-w-md mx-4">
          <h1 className="text-3xl font-bold bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Your cart is empty
          </h1>
          <p className="text-gray-500 mb-6">Looks like you havenot added anything yet.</p>
          <Button asChild className="bg-linear-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700">
            <Link href="/products">Start Shopping</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-white to-indigo-50 py-12">
      <div className="container mx-auto px-4">
        <div className="relative flex items-center justify-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-center bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Shopping Cart
          </h1>

          <button
            onClick={() => setIsConfirmingClear(true)}
            className="absolute right-0 hidden sm:inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-white/80 backdrop-blur-sm px-4 py-2 text-sm font-medium text-red-500 shadow-sm transition-all hover:border-red-300 hover:bg-red-50 hover:text-red-600 hover:shadow-md active:scale-95"
          >
            <Trash2 size={15} />
            Clear All
          </button>
        </div>

        {/* Mobile-only clear button below the heading since absolute positioning gets cramped on small screens */}
        <div className="flex justify-center mb-6 sm:hidden">
          <button
            onClick={() => setIsConfirmingClear(true)}
            className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-white/80 backdrop-blur-sm px-4 py-2 text-sm font-medium text-red-500 shadow-sm transition-all hover:border-red-300 hover:bg-red-50 hover:text-red-600 active:scale-95"
          >
            <Trash2 size={15} />
            Clear All
          </button>
        </div>

        {/* Confirmation modal */}
        {isConfirmingClear && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
            <div className="relative w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
              <button
                onClick={() => setIsConfirmingClear(false)}
                className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 transition"
              >
                <X size={18} />
              </button>

              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50">
                <Trash2 size={22} className="text-red-500" />
              </div>

              <h3 className="text-center text-lg font-bold text-gray-900">
                Clear your cart?
              </h3>
              <p className="mt-2 text-center text-sm text-gray-500">
                This will remove all {items.length} item{items.length > 1 ? "s" : ""} from your cart. This canot be undone.
              </p>

              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => setIsConfirmingClear(false)}
                  className="flex-1 rounded-xl border border-gray-200 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleClearCart}
                  className="flex-1 rounded-xl bg-linear-to-r from-red-500 to-rose-500 py-2.5 text-sm font-semibold text-white shadow-md transition hover:from-red-600 hover:to-rose-600 active:scale-95"
                >
                  Yes, clear it
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="md:col-span-2 space-y-4">
            {items.map((item: CartItem) => (
              <Card key={item.variantId} className="overflow-hidden border-0 shadow-xl rounded-2xl bg-white/80 backdrop-blur-sm transition-all hover:shadow-2xl">
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <div className="relative h-24 w-24 shrink-0 rounded-lg overflow-hidden bg-gray-100 shadow-md">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1">
                      <Link href={`/products/${item.slug}`} className="font-semibold text-gray-800 hover:text-indigo-600 transition">
                        {item.name}
                      </Link>
                      {item.color && item.size && (
                        <p className="text-sm text-gray-500 mt-1">
                          Color: {item.color} | Size: {item.size}
                        </p>
                      )}
                      <p className="font-bold text-indigo-600 mt-1">${item.price}</p>
                      <div className="flex items-center gap-2 mt-3">
                        <Button
                          size="icon"
                          variant="outline"
                          onClick={() => updateItem(item, item.quantity - 1)}
                          className="rounded-full border-gray-300 hover:border-indigo-500 hover:bg-indigo-50"
                        >
                          <Minus size={14} />
                        </Button>
                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                        <Button
                          size="icon"
                          variant="outline"
                          onClick={() => updateItem(item, item.quantity + 1)}
                          className="rounded-full border-gray-300 hover:border-indigo-500 hover:bg-indigo-50"
                        >
                          <Plus size={14} />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => removeItem(item)}
                          className="rounded-full text-red-500 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    </div>
                    <div className="font-bold text-indigo-600 text-lg">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <Card className="border-0 shadow-xl rounded-2xl bg-white/80 backdrop-blur-sm sticky top-24">
            <div className="bg-linear-to-r from-indigo-600 to-purple-600 px-6 py-4 rounded-t-2xl">
              <h2 className="text-xl font-bold text-white">Order Summary</h2>
            </div>
            <CardContent className="p-6 space-y-4">
              <div className="flex justify-between text-gray-700">
                <span>Subtotal</span>
                <span className="font-semibold">${itemsPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>Shipping</span>
                <span className="text-sm text-gray-500">Calculated at checkout</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>Tax</span>
                <span className="text-sm text-gray-500">Calculated at checkout</span>
              </div>
              <div className="border-t border-gray-200 pt-4">
                <div className="flex justify-between text-lg font-bold text-gray-900">
                  <span>Total</span>
                  <span className="text-indigo-600">${itemsPrice.toFixed(2)}</span>
                </div>
              </div>
              <Button asChild className="w-full bg-linear-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold py-4 rounded-xl shadow-md transition-all duration-200">
                <Link href="/checkout">Proceed to Checkout</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}