import { NextRequest, NextResponse } from "next/server";
import { handleJazzCashReturn } from "@/app/actions/payment-actions";

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const params: Record<string, string> = {};
  formData.forEach((value, key) => {
    params[key] = value.toString();
  });

  const result = await handleJazzCashReturn(params);

  if (result.success) {
    return NextResponse.redirect(new URL(`/order/${result.orderId}?payment=success`, req.url));
  }

  const orderId = result.orderId || "";
  const target = orderId ? `/order/${orderId}?payment=failed` : "/checkout?payment=cancelled";
  return NextResponse.redirect(new URL(target, req.url));
}


export async function GET(req: NextRequest) {
  return NextResponse.redirect(new URL("/checkout?payment=cancelled", req.url));
}