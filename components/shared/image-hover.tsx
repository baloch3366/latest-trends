
"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface ImageHoverProps {
  src?: string;
  hoverSrc?: string;
  alt: string;
  className?: string;
}

export function ImageHover({
  src,
  hoverSrc,
  alt,
  className = "relative h-64 w-full",
}: ImageHoverProps) {
  const [isHovered, setIsHovered] = useState(false);

  const imageSizes =
    "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw";

  // No main image
  if (!src) {
    return (
      <div
        className={cn(
          "relative flex items-center justify-center overflow-hidden bg-gray-100",
          className
        )}
      >
        <svg
          className="h-12 w-12 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1}
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      </div>
    );
  }

  // No hover image
  if (!hoverSrc || hoverSrc === src) {
    return (
      <div
        className={cn(
          "relative overflow-hidden",
          className
        )}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={imageSizes}
          className="object-cover"
        />
      </div>
    );
  }

  // Main image + hover image
  return (
    <div
      className={cn(
        "relative overflow-hidden",
        className
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Main image */}
      <Image
        src={src}
        alt={alt}
        fill
        sizes={imageSizes}
        className={cn(
          "object-cover transition-opacity duration-500",
          isHovered ? "opacity-0" : "opacity-100"
        )}
      />

      {/* Hover image */}
      <Image
        src={hoverSrc}
        alt={alt}
        fill
        sizes={imageSizes}
        className={cn(
          "object-cover transition-opacity duration-500",
          isHovered ? "opacity-100" : "opacity-0"
        )}
      />
    </div>
  );
}

