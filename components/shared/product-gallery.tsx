'use client';

import { useState } from 'react';
import Image from 'next/image';
import Zoom from 'react-medium-image-zoom';
import 'react-medium-image-zoom/dist/styles.css';
import { IProduct } from '@/lib/models/product-model';

interface ProductGalleryProps {
  product: IProduct;
  mainImage?: string;   
}

export function ProductGallery({ product, mainImage }: ProductGalleryProps) {
  // Combine images: use mainImage if provided, otherwise product.images.main
  const images = [
    mainImage || product.images?.main,
    ...(product.images?.gallery || []),
  ].filter(Boolean) as string[];

  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedImage = images[selectedIndex];

  // Fallback if no images
  if (images.length === 0) {
    return (
      <div className="flex items-center justify-center h-96 bg-gray-100 rounded-xl">
        <span className="text-gray-400">No Image Available</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row gap-4">
      {/* Main Image with Zoom */}
      <div className="w-full">
        <Zoom>
          <div className="relative h-96 md:h-100 bg-white rounded-xl overflow-hidden">
            <Image
              src={selectedImage}
              alt={`Product image ${selectedIndex + 1}`}
              fill
              className="object-contain transition duration-300"
              priority
            />
          </div>
        </Zoom>
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex md:flex-col flex-row gap-2 md:mt-4 overflow-x-auto md:overflow-visible">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedIndex(idx)}
              onMouseEnter={() => setSelectedIndex(idx)}
              className={`relative w-16 h-16 md:w-20 md:h-20 shrink-0 rounded-lg overflow-hidden border-2 transition ${
                idx === selectedIndex
                  ? 'border-indigo-500'
                  : 'border-gray-200 hover:border-indigo-300'
              }`}
            >
              <Image
                src={img}
                alt={`Thumbnail ${idx + 1}`}
                fill
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}