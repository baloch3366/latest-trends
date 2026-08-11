import HeroSlider from '@/components/layout/hero-slider';
import CategoriesSection from '@/components/layout/categories-section';
import { ProductGrid } from '@/components/shared/product-grid';
import { categoryData } from '@/lib/data/categories';
import { IProduct } from '@/lib/models/product-model';
import {
  GetFeaturedProductsAction,
  GetNewArrivalsAction,
  GetBestSellersAction,
  GetTodayDealsAction,
} from './actions/product-action';
import StoreStats from '@/components/layout/store-state';
import Link from 'next/link';

export default async function HomePage() {
  const [featured, newArrivals, bestSellers, todayDeals] = await Promise.all([
    GetFeaturedProductsAction(4),
    GetNewArrivalsAction(4),
    GetBestSellersAction(4),
    GetTodayDealsAction(4),
  ]);

  return (
    <main>
      {/* Hero */}
      <HeroSlider />

      <StoreStats />

      {/* Categories */}
      <section className="py-6">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <CategoriesSection categories={categoryData} />
        </div>
      </section>

      <Section
        title="Featured Products"
        description="Handpicked styles we think you'll love."
        products={featured}
        viewAll="/products?featured=true"
      />

      <Section
        title="New Arrivals"
        description="Fresh styles just added to the collection."
        products={newArrivals}
        viewAll="/products?sort=newest"
      />

      <Section
        title="Best Sellers"
        description="The styles everyone is talking about."
        products={bestSellers}
        viewAll="/products?sort=best-selling"
      />

      <Section
        title="Today's Deals"
        description="Limited-time offers worth checking out."
        products={todayDeals}
        viewAll="/products?tag=todays-deal"
      />
    </main>
  );
}


function Section({
  title,
  description,
  products,
  viewAll,
}: {
  title: string;
  description: string;
  products: IProduct[];
  viewAll: string;
}) {
  if (!products || products.length === 0) return null;

  return (
    <section className="py-8">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

{/* Section Header */}
<div className="relative mb-8">

  {/* Center Title + Description */}
  <div className="text-center">
    <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl">
      {title}
    </h2>

    <p className="mt-2 text-sm font-medium text-gray-500 sm:text-base">
      {description}
    </p>
  </div>

  {/* View All */}
  <div className="mt-4 flex justify-center sm:absolute sm:right-0 sm:top-1/2 sm:mt-0 sm:-translate-y-1/2">
    <Link
      href={viewAll}
      className="rounded-full border border-gray-200 bg-white px-5 py-2.5 text-sm font-semibold text-indigo-600 shadow-sm transition hover:border-indigo-600 hover:bg-indigo-600 hover:text-white"
    >
      View All →
    </Link>
  </div>

</div>

{/* Products */}
<ProductGrid products={products} limit={4} />
      </div>
    </section>
  );
}

