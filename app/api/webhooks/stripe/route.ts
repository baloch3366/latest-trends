import { NextResponse } from "next/server";
import Stripe from "stripe";
import { Order } from "@/lib/models/order-model";
import dbConnect from "@/lib/database/db";
import { stripe } from "@/lib/stripe";
import { revalidatePath } from "next/cache";

export async function POST(req: Request) {
  const body = await req.text();
  const sig = req.headers.get("stripe-signature");

  if (!sig) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error("Stripe webhook signature verification failed", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const orderId = session.metadata?.orderId;

    if (orderId) {
      await dbConnect();
      await Order.findByIdAndUpdate(orderId, {
        isPaid: true,
        paidAt: new Date(),
        paymentId: session.id,
        paymentStatus: "paid",
        status: "PROCESSING",
      });
      revalidatePath(`/order/${orderId}`);
    }
  }

  return NextResponse.json({ received: true });
}