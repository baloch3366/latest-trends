"use client";

import { useMemo, useState } from "react";
import { IProduct } from "@/lib/models/product-model";
import { PopulatedReview } from "@/types";
import { ProductPrice } from "@/components/shared/product-price";
import { ProductMeta } from "@/components/shared/product-meta";
import { ProductGallery } from "@/components/shared/product-gallery";
import { AddToCartButton } from "@/components/shared/add-to-cart-button";
import { ReviewSection } from "@/components/shared/rating/review-section";
import { Check, Shield, Truck, RefreshCw } from "lucide-react";

interface ProductDetailClientProps {
  product: IProduct;
  initialReviews: PopulatedReview[];
  initialTotal: number;
  initialPage: number;
  totalPages: number;
  userReview: PopulatedReview | null;
}

export default function ProductDetailClient({
  product,
  initialReviews,
  initialTotal,
  initialPage,
  totalPages,
  userReview,
}: ProductDetailClientProps) {
  const [quantity, setQuantity] = useState(1);

  const isDefined = <T,>(value: T | undefined): value is T => value !== undefined;

  // Colors
  const colors = useMemo(() => {
    return [...new Set(product.variants.map((v) => v.color).filter(isDefined))];
  }, [product.variants]);

  const initialColor = colors[0] ?? "";
  const initialSize =
    product.variants.find((v) => v.color === initialColor)?.size ?? "";

  const [selectedColor, setSelectedColor] = useState(initialColor);
  const [selectedSize, setSelectedSize] = useState(initialSize);

  const handleColorChange = (color: string) => {
    setSelectedColor(color);
    const firstSize = product.variants.find((v) => v.color === color)?.size ?? "";
    setSelectedSize(firstSize);
    setQuantity(1);
  };

  const handleSizeChange = (size: string) => {
    setSelectedSize(size);
    setQuantity(1);
  };

  const sizes = useMemo(() => {
    return [
      ...new Set(
        product.variants
          .filter((v) => v.color === selectedColor)
          .map((v) => v.size)
          .filter(isDefined)
      ),
    ];
  }, [product.variants, selectedColor]);

  const selectedVariant = useMemo(() => {
    return (
      product.variants.find(
        (v) => v.color === selectedColor && v.size === selectedSize
      ) ?? product.variants[0]
    );
  }, [product.variants, selectedColor, selectedSize]);

  if (!selectedVariant) {
    return <div className="container py-16 text-center">No variant available.</div>;
  }

  const mainImage = selectedVariant.image || product.images.main || "/placeholder.png";

  return (
    <div className="min-h-screen bg-[#E3E6E6] py-8">
      <div className="container mx-auto max-w-7xl px-4">
        {/* Product Section */}
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Gallery */}
          <ProductGallery product={product} mainImage={mainImage} />

          {/* Product Info */}
          <div className="space-y-4 rounded-2xl bg-white p-6 shadow-lg">
            {/* Brand / Category */}
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-medium text-indigo-700">
                {product.category.toString()|| "Premium"}
              </span>
              <span>•</span>
              <span>In Stock</span>
            </div>

            {/* Name */}
            <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">
              {product.name}
            </h1>

            {/* Rating Summary (inline) */}
            {product.numReviews > 0 && (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <span className="text-lg font-bold text-gray-900">
                    {product.avgRating.toFixed(1)}
                  </span>
                  <div className="flex text-yellow-400">
                    {"★".repeat(Math.round(product.avgRating))}
                    {"☆".repeat(5 - Math.round(product.avgRating))}
                  </div>
                </div>
                <span className="text-sm text-gray-500">
                  ({product.numReviews} reviews)
                </span>
              </div>
            )}

            {/* Price */}
            <ProductPrice
              price={selectedVariant.price}
              size="lg"
              weight="bold"
              className="text-3xl text-indigo-600"
            />

            {/* Description */}
            <p className="text-gray-600 leading-relaxed">{product.description}</p>

            {/* Divider */}
            <hr className="my-2" />

            {/* Product Meta */}
            <ProductMeta product={product} selectedVariant={selectedVariant} />

            {/* Colors */}
            {colors.length > 0 && (
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Color: <span className="font-semibold">{selectedColor}</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {colors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => handleColorChange(color)}
                      className={`rounded-full border-2 px-4 py-2 text-sm transition-all ${
                        selectedColor === color
                          ? "border-indigo-600 bg-indigo-50 text-indigo-700 shadow-md"
                          : "border-gray-200 hover:border-indigo-300 hover:bg-gray-50"
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Sizes */}
            {sizes.length > 0 && (
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Size: <span className="font-semibold">{selectedSize}</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {sizes.map((size) => {
                    const available = product.variants.some(
                      (v) =>
                        v.color === selectedColor &&
                        v.size === size &&
                        v.stock > 0
                    );
                    return (
                      <button
                        key={size}
                        type="button"
                        disabled={!available}
                        onClick={() => handleSizeChange(size)}
                        className={`rounded-md border-2 px-4 py-2 text-sm font-medium transition-all ${
                          selectedSize === size
                            ? "border-indigo-600 bg-indigo-50 text-indigo-700 shadow-md"
                            : "border-gray-200 hover:border-indigo-300 hover:bg-gray-50"
                        } ${!available ? "cursor-not-allowed opacity-40" : ""}`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity + Add to Cart */}
            <div className="flex flex-wrap items-end gap-4 pt-2">
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Qty
                </label>
                <input
                  type="number"
                  min={1}
                  max={selectedVariant.stock}
                  value={quantity}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    if (val < 1) { setQuantity(1); return; }
                    if (val > selectedVariant.stock) { setQuantity(selectedVariant.stock); return; }
                    setQuantity(val);
                  }}
                  className="h-12 w-20 rounded-lg border border-gray-300 px-3 text-center text-lg transition focus:border-indigo-500 focus:ring-indigo-500"
                />
              </div>

              <div className="flex-1">
                <AddToCartButton
                  productId={product._id.toString()}
                  productName={product.name}
                  variant={selectedVariant}
                  quantity={quantity}
                  mainImage={product.images.main}
                  slug={product.slug}
                  className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 py-3 text-base font-semibold text-white shadow-lg transition-all hover:from-indigo-700 hover:to-purple-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
                />
              </div>
            </div>

            {selectedVariant.stock > 0 && selectedVariant.stock <= 5 && (
              <p className="text-sm text-orange-600">
                ⚡ Only {selectedVariant.stock} left – order soon!
              </p>
            )}
            {selectedVariant.stock === 0 && (
              <p className="text-sm font-medium text-red-600">❌ Out of Stock</p>
            )}

            {/* Trust Badges */}
            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-gray-100 pt-4 sm:grid-cols-4">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Shield className="h-4 w-4 text-indigo-500" />
                <span>Secure Checkout</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Truck className="h-4 w-4 text-indigo-500" />
                <span>Fast Delivery</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <RefreshCw className="h-4 w-4 text-indigo-500" />
                <span>30-Day Returns</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Check className="h-4 w-4 text-indigo-500" />
                <span>100% Authentic</span>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-12 rounded-2xl bg-white p-6 shadow-lg">
          <ReviewSection
            product={product}
            reviews={{
              data: initialReviews,
              totalReviews: initialTotal,
              currentPage: initialPage,
              totalPages: totalPages,
            }}
            myReview={userReview}
          />
        </div>
      </div>
    </div>
  );
}