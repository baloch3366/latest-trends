"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  getCart,
  addToCart,
  updateCartItemQuantity,
  removeFromCart,
  clearCart as clearCartAction,
} from "@/app/actions/cart-actions";
import { toast } from "sonner";
import { CartItem } from "@/types";



interface CartStore {
  items: CartItem[];
  itemsPrice: number;
  isLoading: boolean;
  fetchCart: () => Promise<void>;
  addItem: (item: CartItem, qty: number) => Promise<void>;
  updateItem: (item: CartItem, qty: number) => Promise<void>;
  removeItem: (item: CartItem) => Promise<void>;
  clearCart: () => Promise<void>;
}

const calcItemsPrice = (items: CartItem[]) =>
  items.reduce((sum, item) => sum + item.price * item.quantity, 0);

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      itemsPrice: 0,
      isLoading: false,

      fetchCart: async () => {
        set({ isLoading: true });
        try {
          const serverCart = await getCart();
          if (!serverCart) {
            set({ items: [], itemsPrice: 0, isLoading: false });
            return;
          }
          const items: CartItem[] = serverCart.items.map(
            (item: {
              productId: string;
              variantId: string;
              name: string;
              price: number;
              quantity: number;
              image: string;
              slug?: string;
              color?: string;
              size?: string;
            }) => ({
              productId: item.productId,
              variantId: item.variantId,
              name: item.name,
              price: item.price,
              quantity: item.quantity,
              image: item.image,
              slug: item.slug,
              color: item.color,
              size: item.size,
            })
          );
          set({
            items,
            itemsPrice: calcItemsPrice(items),
            isLoading: false,
          });
        } catch (error) {
          console.error("Fetch cart failed", error);
          set({ isLoading: false });
        }
      },

      addItem: async (item, qty) => {
        const previousItems = get().items;
        const existing = previousItems.find((i) => i.variantId === item.variantId);
        const existingQty = existing?.quantity || 0;

        if (item.countInStock !== undefined && existingQty + qty > item.countInStock) {
          toast.error("Not enough stock");
          return;
        }

        let updatedItems: CartItem[];
        if (existing) {
          updatedItems = previousItems.map((i) =>
            i.variantId === item.variantId
              ? { ...i, quantity: i.quantity + qty }
              : i
          );
        } else {
          updatedItems = [...previousItems, { ...item, quantity: qty }];
        }

        set({
          items: updatedItems,
          itemsPrice: calcItemsPrice(updatedItems),
        });

        try {
          // console.log("Sending to server:", item);
          await addToCart(
            item.productId,
            item.variantId,
            item.name,
            item.price,
            item.image,
            qty,
            item.slug,
            item.color,
            item.size,
          );
        } catch (error) {
          console.error("Add item failed", error);
          set({
            items: previousItems,
            itemsPrice: calcItemsPrice(previousItems),
          });
          // toast.error("Failed to add to cart");
            throw error; 
        }
      },

      updateItem: async (item, qty) => {
        if (qty <= 0) return get().removeItem(item);

        const previousItems = get().items;
        const updatedItems = previousItems.map((i) =>
          i.variantId === item.variantId ? { ...i, quantity: qty } : i
        );

        set({
          items: updatedItems,
          itemsPrice: calcItemsPrice(updatedItems),
        });

        try {
          await updateCartItemQuantity(item.variantId, qty);
        } catch (error) {
          console.error("Update failed", error);
          set({
            items: previousItems,
            itemsPrice: calcItemsPrice(previousItems),
          });
          toast.error("Failed to update quantity");
        }
      },

      removeItem: async (item) => {
        const previousItems = get().items;
        const updatedItems = previousItems.filter((i) => i.variantId !== item.variantId);

        set({
          items: updatedItems,
          itemsPrice: calcItemsPrice(updatedItems),
        });

        try {
          await removeFromCart(item.variantId);
        } catch (error) {
          console.error("Remove failed", error);
          set({
            items: previousItems,
            itemsPrice: calcItemsPrice(previousItems),
          });
          toast.error("Failed to remove item");
        }
      },

      clearCart: async () => {
        const previousItems = get().items;
        set({ items: [], itemsPrice: 0 });
        try {
          await clearCartAction();
        } catch (error) {
          console.error("Clear cart failed", error);
          set({
            items: previousItems,
            itemsPrice: calcItemsPrice(previousItems),
          });
          toast.error("Failed to clear cart");
        }
      },
    }),
    {
      name: "cart-storage",
      partialize: (state) => ({ items: state.items, itemsPrice: state.itemsPrice }),
    }
  )
);