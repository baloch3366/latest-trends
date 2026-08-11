import mongoose, { Schema, Model, models } from "mongoose";
import { nanoid } from "nanoid";

import {
  IOrder,
  IOrderItem,
  IShippingAddress,
  IPaymentResult,
} from "@/types/index";

const OrderItemSchema = new Schema<IOrderItem>(
  {
    productId: { type: Schema.Types.ObjectId, ref: "Product", required: true },
    variantId: { type: String, required: true },
    name: { type: String, required: true },
    slug: { type: String, required: true },
    image: { type: String, required: true },
    color: String,
    size: String,
    quantity: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true, min: 0 },
  },
  { _id: false }
);

const ShippingAddressSchema = new Schema<IShippingAddress>(
  {
    fullName: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
    postalCode: { type: String, required: true },
    country: { type: String, required: true },
  },
  { _id: false }
);

const PaymentResultSchema = new Schema<IPaymentResult>(
  {
    id: String,
    status: String,
    email: String,
    provider: String,
    paidAt: Date,
  },
  { _id: false }
);

const OrderSchema = new Schema<IOrder>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    orderNumber: { type: String, required: true, unique: true, index: true },
    items: { type: [OrderItemSchema], required: true },
    shippingAddress: { type: ShippingAddressSchema, required: true },
    paymentMethod: { type: String, required: true },
    paymentResult: { type: PaymentResultSchema },
    itemsPrice: { type: Number, required: true, default: 0 },
    taxPrice: { type: Number, required: true, default: 0 },
    shippingPrice: { type: Number, required: true, default: 0 },
    discountPrice: { type: Number, default: 0 },
    totalPrice: { type: Number, required: true, default: 0 },
    couponCode: String,
    status: {
      type: String,
      enum: ["PENDING", "PAID", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED", "REFUNDED"],
      default: "PENDING",
      index: true,
    },
    isPaid: { type: Boolean, default: false },
    paidAt: Date,
    isDelivered: { type: Boolean, default: false },
    deliveredAt: Date,
    trackingNumber: String,
  },
  { timestamps: true }
);


OrderSchema.pre("validate", function () {
  if (!this.orderNumber) {
    const date = new Date().toISOString().slice(0,10).replace(/-/g,'');
    this.orderNumber = `ORD-${date}-${nanoid(6).toUpperCase()}`;
  }
});

export const Order: Model<IOrder> = models.Order || mongoose.model<IOrder>("Order", OrderSchema);