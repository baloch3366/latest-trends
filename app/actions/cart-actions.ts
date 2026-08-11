"use server";

import { auth } from "@/auth";
import { Cart, ICartItem } from "@/lib/models/cart-model";
import dbConnect from "@/lib/database/db";
import { Types } from "mongoose";
import { revalidatePath } from "next/cache";

async function getUserCart(userId: string) {
  await dbConnect();
  let cart = await Cart.findOne({ userId });
  if (!cart) {
    cart = new Cart({ userId, items: [], totalPrice: 0 });
    await cart.save();
  }
  return cart;
}

export async function addToCart(
  productId: string,
  variantId: string,
  name: string,
  price: number,
  image: string,
  quantity: number = 1,
  slug: string,
  color?: string,
  size?: string,
) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const cart = await getUserCart(session.user.id);
  const existingIndex = cart.items.findIndex(
    (item: ICartItem) => item.variantId === variantId
  );

  if (existingIndex > -1) {
    cart.items[existingIndex].quantity += quantity;
  } else {
    // console.log("Saving slug:", slug);
    cart.items.push({
      productId: new Types.ObjectId(productId),
      variantId,
      name,
      price,
      quantity,
      image,
      slug,
      color,
      size,
    });
  }

  cart.totalPrice = cart.items.reduce(
    (sum: number, item: ICartItem) => sum + item.price * item.quantity,
    0
  );
  await cart.save();
  revalidatePath("/cart");
  return { success: true };
}

export async function updateCartItemQuantity(variantId: string, quantity: number) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const cart = await getUserCart(session.user.id);
  const itemIndex = cart.items.findIndex((i: ICartItem) => i.variantId === variantId);
  if (itemIndex === -1) throw new Error("Item not found");

  if (quantity <= 0) {
    cart.items.splice(itemIndex, 1);
  } else {
    cart.items[itemIndex].quantity = quantity;
  }

  cart.totalPrice = cart.items.reduce(
    (sum: number, i: ICartItem) => sum + i.price * i.quantity,
    0
  );
  await cart.save();
  revalidatePath("/cart");
  return { success: true };
}

export async function removeFromCart(variantId: string) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const cart = await getUserCart(session.user.id);
  cart.items = cart.items.filter((i: ICartItem) => i.variantId !== variantId);
  cart.totalPrice = cart.items.reduce(
    (sum: number, i: ICartItem) => sum + i.price * i.quantity,
    0
  );
  await cart.save();
  revalidatePath("/cart");
  return { success: true };
}

export async function getCart() {
  const session = await auth();
  if (!session?.user?.id) return null;
  const cart = await getUserCart(session.user.id);
  // console.dir(cart.items, { depth: null });

   return JSON.parse(JSON.stringify(cart));
}

export async function clearCart() {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");
  const cart = await getUserCart(session.user.id);
  cart.items = [];
  cart.totalPrice = 0;
  await cart.save();
  revalidatePath("/cart");
  return { success: true };
}