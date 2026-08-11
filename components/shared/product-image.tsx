
"use client";

import Image from "next/image";
import { IProduct } from "@/lib/models/product-model";
import { ProductBadges } from "./product-badges";

interface ProductImageProps {
  product: IProduct;
  fill?: boolean;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  sizes?: string;
  showBadges?: boolean;
}

export function ProductImage({
  product,
  fill = true,
  className = "relative h-64 w-full overflow-hidden rounded-xl bg-gray-200",
  imageClassName = "object-cover transition-transform duration-300 group-hover:scale-110",
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw",
  showBadges = true,
}: ProductImageProps) {
  const mainImage = product.images?.main;
  const fallbackImage = "/images/placeholder.png";

  return (
    <div className={`group ${className}`}>
      <Image
        src={mainImage || fallbackImage}
        alt={product.name}
        fill={fill}
        className={imageClassName}
        priority={priority}
        sizes={sizes}
        placeholder="blur"
        blurDataURL={fallbackImage}
      />

      {showBadges && <ProductBadges product={product} />}
    </div>
  );
}

