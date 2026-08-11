import { IProduct } from '@/lib/models/product-model';
import { ProductCard } from './product-card';

interface ProductGridProps {
  products: IProduct[];
  limit?: number;
}

export function ProductGrid({ products, limit }: ProductGridProps) {
  const displayProducts = limit ? products.slice(0, limit) : products;

  if (displayProducts.length === 0) {
    return <p className="text-center text-gray-500 text-lg">No products found.</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {displayProducts.map((product) => (
        <ProductCard key={product._id.toString()} product={product} />
      ))}
    </div>
  );
}
