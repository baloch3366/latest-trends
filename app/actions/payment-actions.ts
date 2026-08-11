"use server";

import { auth } from "@/auth";
import crypto from "crypto";

import { Order } from "@/lib/models/order-model";
import dbConnect from "@/lib/database/db";

import {
  Client,
  Environment,
  LogLevel,
  OrdersController,
  CheckoutPaymentIntent,
} from "@paypal/paypal-server-sdk";
import { IOrderItem } from "@/types";
import { stripe } from "@/lib/stripe";

// ================================================================
// TYPES
// ================================================================

export type PaymentResult =
  | { method: "stripe"; url: string }
  | { method: "paypal"; approvalUrl: string; paypalOrderId: string }
  | { method: "jazzcash"; paymentUrl: string; transactionId: string }
  | { method: "cash_on_delivery" };

export type JazzCashReturnResult =
  | { success: true; orderId: string }
  | { success: false; orderId: string; reason: string };

// ================================================================
// STRIPE
// ================================================================
// export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
//   apiVersion: "2026-06-24.dahlia",
// });

export async function createStripeCheckoutSession(orderId: string): Promise<PaymentResult> {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  await dbConnect();

  const order = await Order.findOne({ _id: orderId, userId: session.user.id });
  if (!order) throw new Error("Order not found");
  if (order.isPaid) throw new Error("Order already paid");

  const stripeSession = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: order.items.map((item: IOrderItem) => ({
      price_data: {
        currency: "usd",
        product_data: { name: item.name },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.quantity,
    })),
    mode: "payment",
success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/order/${orderId}?payment=success&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/order/${orderId}?payment=cancelled`,
    metadata: { orderId },
  });

  return { method: "stripe", url: stripeSession.url! };
}

// Stripe orders are marked paid exclusively via the verified webhook
// (app/api/stripe/webhook/route.ts) — never via the success_url redirect.

// ================================================================
// PAYPAL
// ================================================================

function getPayPalClient() {
  return new Client({
    clientCredentialsAuthCredentials: {
      oAuthClientId: process.env.PAYPAL_CLIENT_ID,
      oAuthClientSecret: process.env.PAYPAL_CLIENT_SECRET,
    },
    timeout: 0,
    environment: process.env.PAYPAL_MODE === "sandbox" ? Environment.Sandbox : Environment.Production,
    logging: {
      logLevel: LogLevel.Info,
      logRequest: { logBody: false },
      logResponse: { logHeaders: false },
    },
  });
}

export async function createPayPalOrder(orderId: string): Promise<PaymentResult> {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  await dbConnect();

  const order = await Order.findOne({ _id: orderId, userId: session.user.id });
  if (!order) throw new Error("Order not found");
  if (order.isPaid) throw new Error("Order already paid");

  const client = getPayPalClient();
  const ordersController = new OrdersController(client);

  const { result } = await ordersController.createOrder({
    body: {
      intent: CheckoutPaymentIntent.Capture,
      purchaseUnits: [
        {
          amount: {
            currencyCode: "USD",
            value: order.totalPrice.toFixed(2),
          },
        },
      ],
      applicationContext: {
        returnUrl: `${process.env.NEXT_PUBLIC_BASE_URL}/api/paypal/return?orderId=${orderId}`,
        cancelUrl: `${process.env.NEXT_PUBLIC_BASE_URL}/order/${orderId}?payment=cancelled`,
      },
    },
    prefer: "return=representation",
  });

  const approveLink = result.links?.find((link) => link.rel === "approve");
  if (!approveLink?.href) throw new Error("PayPal approval URL missing");

  return {
    method: "paypal",
    approvalUrl: approveLink.href,
    paypalOrderId: result.id!,
  };
}

/**
 * Captures a PayPal order and marks the corresponding local order as paid.
 * Requires an authenticated session tied to the order, and verifies the
 * captured amount matches what we expect before trusting it.
 */
export async function capturePayPalOrder(paypalOrderId: string, orderId: string) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  await dbConnect();

  const order = await Order.findOne({ _id: orderId, userId: session.user.id });
  if (!order) throw new Error("Order not found");

  // Idempotent: don't re-capture or re-process if already paid
  if (order.isPaid) {
    return { success: true };
  }

  const client = getPayPalClient();
  const ordersController = new OrdersController(client);

  const { result } = await ordersController.captureOrder({
    id: paypalOrderId,
    prefer: "return=representation",
  });

  if (result.status !== "COMPLETED") {
    return { success: false };
  }

  const capturedAmount =
    result.purchaseUnits?.[0]?.payments?.captures?.[0]?.amount?.value;

  if (!capturedAmount || Number(capturedAmount).toFixed(2) !== order.totalPrice.toFixed(2)) {
    throw new Error("PayPal captured amount does not match order total");
  }

  await markOrderAsPaid(orderId, paypalOrderId);
  return { success: true };
}

// ================================================================
// JAZZCASH
// ================================================================

function generateJazzCashHash(params: Record<string, string>, salt: string): string {
  const keys = Object.keys(params)
    .filter((k) => params[k] !== undefined && params[k] !== "")
    .sort();
  const stringToHash = keys.map((key) => `${key}=${params[key]}`).join("&") + `&${salt}`;
  return crypto.createHash("sha256").update(stringToHash).digest("hex").toUpperCase();
}

function formatJazzCashDateTime(date: Date): string {
  const pad = (n: number) => n.toString().padStart(2, "0");
  return (
    date.getFullYear().toString() +
    pad(date.getMonth() + 1) +
    pad(date.getDate()) +
    pad(date.getHours()) +
    pad(date.getMinutes()) +
    pad(date.getSeconds())
  );
}

export async function createJazzCashPayment(orderId: string): Promise<PaymentResult> {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  await dbConnect();

  const order = await Order.findOne({ _id: orderId, userId: session.user.id });
  if (!order) throw new Error("Order not found");
  if (order.isPaid) throw new Error("Order already paid");

  const now = new Date();
  const expiry = new Date(now.getTime() + 60 * 60 * 1000);

  const txnRefNo = `T${now.getTime()}${Math.floor(Math.random() * 1000)}`;

  const params: Record<string, string> = {
    pp_Version: "1.1",
    pp_TxnType: "MWALLET",
    pp_Language: "EN",
    pp_MerchantID: process.env.JAZZCASH_MERCHANT_ID,
    pp_Password: process.env.JAZZCASH_PASSWORD,
    pp_Amount: Math.round(order.totalPrice * 100).toString(),
    pp_TxnCurrency: "PKR",
    pp_TxnDateTime: formatJazzCashDateTime(now),
    pp_TxnExpiryDateTime: formatJazzCashDateTime(expiry),
    pp_TxnRefNo: txnRefNo,
    pp_BillReference: orderId,
    pp_Description: `Order #${order.orderNumber}`,
    pp_ReturnURL: `${process.env.NEXT_PUBLIC_BASE_URL}/api/jazzcash/return`,
  };

  const hash = generateJazzCashHash(params, process.env.JAZZCASH_INTEGRITY_SALT);

  const baseUrl =
    process.env.JAZZCASH_ENVIRONMENT === "production"
      ? "https://payments.jazzcash.com.pk"
      : "https://sandbox.jazzcash.com.pk";

  const paymentUrl =
    `${baseUrl}/CustomerPortal/transactionmanagement/merchantform/` +
    "?" +
    new URLSearchParams({
      ...params,
      pp_SecureHash: hash,
    });

  return {
    method: "jazzcash",
    paymentUrl,
    transactionId: txnRefNo,
  };
}

/**
 * Handles JazzCash's return. Verifies pp_SecureHash before trusting ANY
 * field, confirms the response code, and checks the amount matches the
 * order total before marking it paid.
 *
 * Field names (pp_ResponseCode, pp_Amount format, etc.) depend on your
 * specific JazzCash integration (HostedCheckout vs Mobile Wallet vs API) —
 * confirm against your merchant integration guide.
 */
export async function handleJazzCashReturn(
  rawParams: Record<string, string>
): Promise<JazzCashReturnResult> {
  await dbConnect();

  const { pp_SecureHash, ...rest } = rawParams;

  const orderId = rest.pp_BillReference;
  const transactionId = rest.pp_TxnRefNo;

  if (!orderId || !transactionId) {
    return { success: false, orderId: orderId ?? "", reason: "Missing order reference" };
  }

  if (!pp_SecureHash) {
    return { success: false, orderId, reason: "Missing secure hash" };
  }

  const expectedHash = generateJazzCashHash(rest, process.env.JAZZCASH_INTEGRITY_SALT);
  if (expectedHash !== pp_SecureHash) {
    return { success: false, orderId, reason: "Invalid secure hash" };
  }

  const order = await Order.findById(orderId);
  if (!order) {
    return { success: false, orderId, reason: "Order not found" };
  }

  if (order.isPaid) {
    return { success: true, orderId };
  }

  if (rest.pp_ResponseCode !== "000") {
    return { success: false, orderId, reason: rest.pp_ResponseMessage || "Payment not successful" };
  }

  if (rest.pp_Amount) {
    const paidAmount = Number(rest.pp_Amount) / 100;
    if (paidAmount.toFixed(2) !== order.totalPrice.toFixed(2)) {
      return { success: false, orderId, reason: "Amount mismatch" };
    }
  }

  await markOrderAsPaid(orderId, transactionId);
  return { success: true, orderId };
}

// ================================================================
// HELPERS
// ================================================================

import { revalidatePath } from "next/cache";

export async function markOrderAsPaid(orderId: string, paymentId: string) {
  await dbConnect();
  await Order.findByIdAndUpdate(orderId, {
    isPaid: true,
    paidAt: new Date(),
    paymentId,
    paymentStatus: "paid",
    status: "PROCESSING",
  });
  revalidatePath(`/order/${orderId}`);
}

// ================================================================
// PROCESS PAYMENT
// ================================================================

export async function processPayment(orderId: string, paymentMethod: string): Promise<PaymentResult> {
  switch (paymentMethod) {
    case "stripe":
      return createStripeCheckoutSession(orderId);
    case "paypal":
      return createPayPalOrder(orderId);
    case "jazzcash":
      return createJazzCashPayment(orderId);
    case "cash_on_delivery":
      return { method: "cash_on_delivery" };
    default:
      throw new Error("Unsupported payment method");
  }
}

// ================================================================
// RETRY
// ================================================================

export async function retryPayment(orderId: string, paymentMethod: string) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  await dbConnect();

  const order = await Order.findOne({ _id: orderId, userId: session.user.id });
  if (!order) throw new Error("Order not found");

  if (order.isPaid) throw new Error("Already paid");

  return processPayment(orderId, paymentMethod);
}


