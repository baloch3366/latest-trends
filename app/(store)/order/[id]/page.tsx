
import { getOrderById } from "@/app/actions/order-actions";
import { markOrderAsPaid } from "@/app/actions/payment-actions";
import PayAgainButton from "./pay-again-button";
import Link from "next/link";
import { stripe } from "@/lib/stripe";
import OrderStatusPoller from "./order-status-poller";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function OrderPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ payment?: string; session_id?: string }>;
}) {
  const { id } = await params;
  const { payment, session_id } = await searchParams;

  let order = await getOrderById(id);
  if (!order) {
    return (
      <div className="container py-16 text-center">
        <h1 className="text-2xl font-bold text-red-600">Order Not Found</h1>
        <Link href="/" className="mt-4 inline-block text-indigo-600 hover:underline">
          Return to Home
        </Link>
      </div>
    );
  }

  
  if (payment === "success" && !order.isPaid && session_id) {
    try {
      const checkoutSession = await stripe.checkout.sessions.retrieve(session_id);

      if (
        checkoutSession.payment_status === "paid" &&
        checkoutSession.metadata?.orderId === order._id.toString()
      ) {
        await markOrderAsPaid(order._id.toString(), checkoutSession.id);
        order = await getOrderById(id);
      }
    } catch (error) {
      console.error("Stripe session verification failed:", error);
    }
  }

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">Order #{order.orderNumber}</h1>
      <p className="mt-3">Payment Status: {order.isPaid ? "Paid ✅" : "Pending"}</p>
      <p>Order Status: {order.status}</p>
      <p>Total: ${order.totalPrice.toFixed(2)}</p>

      {!order.isPaid && order.paymentMethod !== "cash_on_delivery" && (
        <>
          <PayAgainButton orderId={order._id.toString()} paymentMethod={order.paymentMethod} />
          
          <OrderStatusPoller orderId={order._id.toString()} />
        </>
      )}
    </div>
  );
}