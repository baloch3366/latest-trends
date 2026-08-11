import mongoose, { Schema, models, Model, Document } from "mongoose";


// --------------------------------------------------------
// VARIANT INTERFACE & SCHEMA
// --------------------------------------------------------
export interface IProductVariant {
  sku: string;
  color?: string;
  size?: string;
  price: number;
  stock: number;
  image?: string;
}

const VariantSchema = new Schema<IProductVariant>(
  {
    sku: {type: String,required: true,trim: true,},
    color: { type: String, trim: true },
    size: { type: String, trim: true, uppercase: true },
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, required: true, min: 0, default: 0 },
    image: { type: String, default: "" },
  },
  { _id: false }
);

// --------------------------------------------------------
// MAIN PRODUCT INTERFACE (extends Document)
// --------------------------------------------------------
export interface IProduct extends Document {
  name: string;
  slug: string;
  description: string;
  shortDescription?: string;
  category: mongoose.Types.ObjectId;
  images: {
    main: string;
    gallery: string[];
  };
  tags: string[];
  featured: boolean;
  status: "ACTIVE" | "INACTIVE" | "DRAFT";
  totalSold: number;
  variants: IProductVariant[];
  basePrice?: number;
  baseInventory?: number;
  avgRating: number;
  numReviews: number;
  ratingDistribution: {
    rating: number;
    count: number;
  }[];
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String, required: true, trim: true },
    shortDescription: { type: String, trim: true },
    category: { type: Schema.Types.ObjectId, ref: "Category", required: true },
    images: {
      main: { type: String, default: "" },
      gallery: [{ type: String }],
    },
    tags: [{ type: String, lowercase: true, trim: true }],
    featured: { type: Boolean, default: false },
    status: { type: String, enum: ["ACTIVE", "INACTIVE", "DRAFT"], default: "DRAFT" },
    totalSold: { type: Number, default: 0, min: 0 },
    variants: { type: [VariantSchema], default: [] },
    basePrice: { type: Number, min: 0 },
    baseInventory: { type: Number, min: 0, default: 0 },
    avgRating: {  type: Number, default: 0, min: 0, max: 5,},

    numReviews: {  type: Number,default: 0,  min: 0},
    ratingDistribution: {
      type: [
        {
          rating: {
            type: Number,
          },
          count: {
            type: Number,
          },
        },
      ],
      default: [],
    },
  },
  { timestamps: true }
);

// Indexes
ProductSchema.index({ slug: 1 });
ProductSchema.index({ category: 1 });
ProductSchema.index({ featured: 1 });
ProductSchema.index({ tags: 1 });
ProductSchema.index({ avgRating: -1 });
ProductSchema.index({ "variants.sku": 1 }); // NOT unique – used for manual validation

// --------------------------------------------------------
// MANUAL SKU VALIDATION (async middleware – no `next` parameter)
// --------------------------------------------------------
ProductSchema.pre("save", async function (this: IProduct) {
    if (this.variants.length > 0) {
    this.basePrice = Math.min(
      ...this.variants.map((v) => v.price)
    );

    this.baseInventory = this.variants.reduce(
      (total, v) => total + v.stock,
      0
    );
  }
  // Only run if variants were modified
  if (!this.isModified("variants")) return;

  const skus = this.variants.map((v) => v.sku).filter(Boolean);

  // 1) Check for duplicate SKUs inside the same product
  const uniqueSkus = new Set(skus);
  if (skus.length !== uniqueSkus.size) {
    throw new Error("Duplicate SKU found inside product variants");
  }

  // 2) Check for SKU collision with other products
  if (skus.length > 0) {
    const existingProduct = await mongoose.models.Product.findOne({
      _id: { $ne: this._id },
      "variants.sku": { $in: skus },
    });
    if (existingProduct) {
      throw new Error(`SKU collision: one of the SKUs already exists in product "${existingProduct.name}"`);
    }
  }
});

// --------------------------------------------------------
// EXPORT MODEL
// --------------------------------------------------------
export const Product: Model<IProduct> =
  models.Product || mongoose.model<IProduct>("Product", ProductSchema);

export default Product;

