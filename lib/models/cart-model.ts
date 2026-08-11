import mongoose, { Schema, models } from "mongoose";

export interface ICartItem {
  productId: mongoose.Types.ObjectId;
  variantId: string;        // e.g. "productId-color-size"
  name: string;
  price: number;
  quantity: number;
  image: string;
  slug: string;
  color?: string;
  size?: string;
}

export interface ICart {
  userId: mongoose.Types.ObjectId;
  items: ICartItem[];
  totalPrice: number;
  updatedAt: Date;
}

const CartItemSchema = new Schema<ICartItem>({
  productId: { type: Schema.Types.ObjectId, ref: "Product", required: true },
  variantId: { type: String, required: true, unique: false },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true, min: 1 },
  image: { type: String, required: true },
  slug: { type: String, required: true },
  color: { type: String },
  size: { type: String },
});

const CartSchema = new Schema<ICart>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    items: [CartItemSchema],
    totalPrice: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Cart = models.Cart || mongoose.model<ICart>("Cart", CartSchema);