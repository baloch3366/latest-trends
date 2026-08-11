
import Link from "next/link";
import { Eye } from "lucide-react";

import { IProduct } from "@/lib/models/product-model";
import { ProductPrice } from "./product-price";
import { ImageHover } from "./image-hover";
import { ProductBadges } from "./product-badges";
import Rating from "./rating/rating";

interface ProductCardProps {
  product: IProduct;
}

export function ProductCard({ product }: ProductCardProps) {
  const mainImage = product.images?.main;
  const hoverImage = product.images?.gallery?.[0];

  const useHoverEffect =
    !!mainImage &&
    !!hoverImage &&
    mainImage !== hoverImage;

  const displayPrice =
    product.variants?.length > 0
      ? Math.min(...product.variants.map((variant) => variant.price))
      : (product.basePrice ?? 0);

  return (
    <div className="group overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Image */}
      <div className="relative">
        <ImageHover
          src={mainImage || "/images/placeholder.png"}
          hoverSrc={useHoverEffect ? hoverImage : undefined}
          alt={product.name}
          className="h-46 w-full md:h-50"
        />

        {/* Product Badges */}
        <ProductBadges product={product} />

        {/* Quick View */}
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/40 opacity-0 transition duration-300 group-hover:opacity-100">
          <Link
            href={`/products/${product.slug}`}
            className="flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-semibold text-gray-900 shadow-lg transition hover:scale-105"
          >
            <Eye className="h-4 w-4" />
            Quick View
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="space-y-3 p-4">
        {/* Product Name */}
        <h2 className="line-clamp-2 min-h-[48px] text-base font-bold leading-6 text-slate-900 transition group-hover:text-indigo-600 sm:text-lg">
          {product.name}
        </h2>

        {/* Description */}
        <p className="line-clamp-2 min-h-[40px] text-sm leading-5 text-gray-500">
          {product.shortDescription || "Discover this product."}
        </p>

        {/* Rating + Sold */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <Rating
              rating={product.avgRating}
              size="sm"
            />

            <span className="truncate text-sm text-gray-500">
              {product.avgRating.toFixed(1)} ({product.numReviews} reviews)
            </span>
          </div>

          <span className="shrink-0 text-xs font-medium text-gray-400">
            {product.totalSold}+ Sold
          </span>
        </div>

        {/* Price + View */}
        <div className="flex items-center justify-between border-t border-gray-100 pt-3">
          <ProductPrice
            price={displayPrice}
            size="md"
            weight="semibold"
            className="text-indigo-600"
          />

          <Link
            href={`/products/${product.slug}`}
            className="rounded-xl border border-indigo-600 px-4 py-2 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-600 hover:text-white"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
}

