
'use client';

import { useState } from 'react';
import { useCartStore } from '@/hooks/use-cart-store';
import { IProductVariant } from '@/lib/models/product-model';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

interface AddToCartButtonProps {
  productId: string;
  productName: string;
  variant: IProductVariant;
  quantity?: number;
  className?: string;
  mainImage?: string;
  slug: string;
}

export function AddToCartButton({
  productId,
  productName,
  variant,
  quantity = 1,
  className = '',
  mainImage = '/placeholder.png',
  slug,
}: AddToCartButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const { addItem } = useCartStore();

  const router = useRouter();

  const handleAddToCart = async () => {
    if (variant.stock === 0) {
      toast.error('Out of stock');
      return;
    }
    setIsLoading(true);
    try {
      let displayName = productName;
      if (variant.color || variant.size) {
        const attrs = [variant.color, variant.size].filter(Boolean).join('/');
        if (attrs) displayName = `${productName} (${attrs})`;
      }

      await addItem(
        {
          productId,
          variantId: variant.sku,
          name: displayName,
          price: variant.price,
          quantity,
          image: variant.image || mainImage,
          color: variant.color || '',
          size: variant.size || '',
          countInStock: variant.stock,
          slug: slug,
        },
        quantity
      );

      toast.success('Added to cart', {
        description: displayName,
        action: {
          label: 'View Cart',
          onClick: () => router.push('/cart'),
        },
      });
    } catch (error) {
      toast.error('Please login first');
      router.push(
        `/sign-in?callbackUrl=${encodeURIComponent(window.location.pathname)}`
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleAddToCart}
      disabled={variant.stock === 0 || isLoading}
      className={`inline-flex items-center justify-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors ${className}`}
    >
      {isLoading ? 'Adding...' : variant.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
    </button>
  );
}