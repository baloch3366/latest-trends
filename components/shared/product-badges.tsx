import { cn } from '@/lib/utils';
import { IProduct } from '@/lib/models/product-model';

interface ProductBadgesProps {
  product: IProduct;
  className?: string;
}

export function ProductBadges({ product, className }: ProductBadgesProps) {
  const hasStock =
    product.variants?.length > 0 ? product.variants.some((v) => v.stock > 0) : (product.baseInventory ?? 0) > 0;

  const isTodayDeal = product.tags?.includes('todays-deal');

  return (
    <div className={cn('absolute left-3 top-3 z-10 flex flex-wrap gap-2', className)}>
      {/* Featured */}
      {product.featured && (
        <span className="rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white shadow">Featured</span>
      )}

      {/* Today's Deal */}
      {isTodayDeal && (
        <span className="rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white shadow">
          Today&apos;s Deal
        </span>
      )}

      {/* Out of Stock */}
      {product.status === 'ACTIVE' && !hasStock && (
        <span className="rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white shadow">Out of Stock</span>
      )}
    </div>
  );
}
