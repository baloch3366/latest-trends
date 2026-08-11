import { IProduct } from '@/lib/models/product-model';

interface ProductMetaProps {
  product: IProduct;
  selectedVariant?: IProduct['variants'][0]; // current selected variant
}

export function ProductMeta({ product, selectedVariant }: ProductMetaProps) {
  // Use selected variant if provided, otherwise fallback to first variant
  const variant = selectedVariant || product.variants?.[0];
  const stock = variant?.stock ?? 0;
  const sku = variant?.sku;

  // Determine stock status text and color
  let stockStatus = 'Out of Stock';
  let stockColor = 'text-red-600';
  if (stock > 0) {
    if (stock < 5) {
      stockStatus = 'Low Stock';
      stockColor = 'text-orange-600';
    } else {
      stockStatus = 'In Stock';
      stockColor = 'text-green-600';
    }
  }

  return (
    <div className="space-y-2 text-sm text-gray-600">
      {/* Product tags */}
      {product.tags && product.tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {product.tags.map(tag => (
            <span key={tag} className="bg-gray-100 px-2 py-1 rounded-full text-xs">
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Availability (based on selected variant) */}
      <div className="flex items-center gap-2">
        <span className="font-medium">Availability:</span>
        <span className={stockColor}>{stockStatus}</span>
        {stock > 0 && stock < 5 && (
          <span className="text-orange-600 text-xs">(Only {stock} left)</span>
        )}
      </div>

      {/* SKU (from selected variant) */}
      {sku && <div>SKU: {sku}</div>}
    </div>
  );
}