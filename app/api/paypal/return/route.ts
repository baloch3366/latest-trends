import { NextRequest, NextResponse } from "next/server";
import { capturePayPalOrder } from "@/app/actions/payment-actions";

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token");
  const orderId = req.nextUrl.searchParams.get("orderId");

  if (!token || !orderId) {
    return NextResponse.redirect(new URL("/checkout?payment=cancelled", req.url));
  }

  try {
    const result = await capturePayPalOrder(token, orderId);
    if (result.success) {
      return NextResponse.redirect(new URL(`/order/${orderId}?payment=success`, req.url));
    }
    return NextResponse.redirect(new URL(`/order/${orderId}?payment=failed`, req.url));
  } catch (err) {
    console.error("PayPal capture error", err);
    return NextResponse.redirect(new URL(`/order/${orderId}?payment=failed`, req.url));
  }
}



































