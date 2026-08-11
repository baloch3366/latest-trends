import { Product, IProduct } from "@/lib/models/product-model";
import { Types } from "mongoose";
import dbConnect from "../database/db";

export async function getRelatedProducts(
  category: string,
  productId: string,
  limit = 4
): Promise<IProduct[]> {
  await dbConnect();

  const products = await Product.find({
    status: "ACTIVE",
    category,
    _id: { $ne: new Types.ObjectId(productId) },
  })
    .populate("category")
    .sort({ totalSold: -1 })
    .limit(limit)
    .lean<IProduct[]>();

  return JSON.parse(JSON.stringify(products));
}

