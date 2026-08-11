
"use server";

import { auth } from "@/auth";
import { Order } from "@/lib/models/order-model";
import { Cart } from "@/lib/models/cart-model";
import { CartItem, IShippingAddress } from "@/types";
import dbConnect from "@/lib/database/db";
import { Types } from "mongoose";
import { revalidatePath } from "next/cache";

export type CreateOrderResult =
  | { success: true; orderId: string }
  | { success: false; message: string };

export async function createOrder(data: {
  shippingAddress: IShippingAddress;
  paymentMethod: string;
  items: CartItem[];
  itemsPrice: number;
  taxPrice: number;
  shippingPrice: number;
  totalPrice: number;
}): Promise<CreateOrderResult> {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return { success: false, message: "You must be logged in to place an order" };
    }

    if (!data.items || data.items.length === 0) {
      return { success: false, message: "Your cart is empty" };
    }

    await dbConnect();

    const order = await Order.create({
      userId: new Types.ObjectId(session.user.id),
      items: data.items.map((item) => ({
        productId: new Types.ObjectId(item.productId),
        variantId: item.variantId,
        name: item.name,
        slug: item.slug || "",
        image: item.image,
        color: item.color,
        size: item.size,
        quantity: item.quantity,
        price: item.price,
      })),
      shippingAddress: data.shippingAddress,
      paymentMethod: data.paymentMethod,
      itemsPrice: data.itemsPrice,
      taxPrice: data.taxPrice,
      shippingPrice: data.shippingPrice,
      totalPrice: data.totalPrice,
      status: "PENDING",
      isPaid: false,
      isDelivered: false,
    });


    await Cart.findOneAndUpdate(
      { userId: session.user.id },
      { items: [], totalPrice: 0 }
    );
    revalidatePath("/cart");

    return { success: true, orderId: order._id.toString() };
  } catch (err) {
    console.error("createOrder error", err);
    return { success: false, message: "Failed to create order. Please try again." };
  }
}

export async function getOrderById(orderId: string) {
  await dbConnect();
  const order = await Order.findById(orderId).lean();
  return order ? JSON.parse(JSON.stringify(order)) : null;
}