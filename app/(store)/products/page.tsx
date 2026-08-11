
import Link from "next/link";
import { ProductGrid } from "@/components/shared/product-grid";
import ProductFilters from "@/components/shared/product-filtering";
import { getProducts } from "@/lib/services/product-query";
import { PAGE_SIZE } from "@/types";

type SearchParams = Promise<{
  query?: string;
  category?: string;
  tag?: string;
  sort?: "newest" | "best-selling" | "price-low" | "price-high" | "rating";
  page?: string;
  featured?: string;
  minPrice?: string;
  maxPrice?: string;
  rating?: string;
}>;

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;

  const result = await getProducts({
    query: params.query,
    category: params.category,
    tag: params.tag,
    sort: params.sort,
    page: Number(params.page) || 1,
    limit: PAGE_SIZE,

    featured: params.featured === "true",

    minPrice:
      params.minPrice !== undefined
        ? Number(params.minPrice)
        : undefined,

    maxPrice:
      params.maxPrice !== undefined
        ? Number(params.maxPrice)
        : undefined,

    minRating:
      params.rating !== undefined
        ? Number(params.rating)
        : undefined,
  });

  // Preserve filters during pagination
  const baseParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value && key !== "page") {
      baseParams.set(key, value);
    }
  });

  // Page title
  let title = "All Products";

  if (params.featured === "true") {
    title = "Featured Products";
  } else if (params.tag === "todays-deal") {
    title = "Today's Deals";
  } else if (params.sort === "newest") {
    title = "New Arrivals";
  } else if (params.sort === "best-selling") {
    title = "Best Sellers";
  } else if (params.sort === "price-low") {
    title = "Price: Low to High";
  } else if (params.sort === "price-high") {
    title = "Price: High to Low";
  } else if (params.sort === "rating") {
    title = "Top Rated Products";
  } else if (params.query) {
    title = `Search: "${params.query}"`;
  } else if (params.category) {
    title = params.category;
  }

  return (
    <main className="py-10">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            {title}
          </h1>

          <p className="mt-2 text-gray-500">
            Find the perfect products for your style.
          </p>
        </div>

        {/* Filters + Products */}
        <div className="flex flex-col gap-8 lg:flex-row">

          {/* Sidebar Filters */}
          <ProductFilters />

          {/* Products */}
          <div className="min-w-0 flex-1">
            {result.data.length === 0 ? (
              <div className="py-20 text-center">
                <h2 className="text-2xl font-semibold">
                  No products found
                </h2>

                <p className="mt-2 text-gray-500">
                  Try changing your search or filters.
                </p>

                <Link
                  href="/products"
                  className="mt-5 inline-block rounded-lg bg-indigo-600 px-6 py-3 text-white"
                >
                  Browse All Products
                </Link>
              </div>
            ) : (
              <>
                <ProductGrid products={result.data} />

                <p className="mt-6 text-center text-sm text-gray-500">
                  Showing {result.from}–{result.to} of{" "}
                  {result.totalProducts} products
                </p>

                {result.totalPages > 1 && (
                  <div className="mt-8 flex justify-center gap-2">
                    {Array.from(
                      { length: result.totalPages },
                      (_, index) => {
                        const page = index + 1;

                        const href = `?${baseParams.toString()}${
                          baseParams.toString() ? "&" : ""
                        }page=${page}`;

                        return (
                          <Link
                            key={page}
                            href={href}
                            className={`rounded-md border px-4 py-2 transition ${
                              page === result.currentPage
                                ? "border-indigo-600 bg-indigo-600 text-white"
                                : "border-gray-300 hover:bg-gray-100"
                            }`}
                          >
                            {page}
                          </Link>
                        );
                      }
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}