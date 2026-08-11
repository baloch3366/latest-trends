"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function ProductFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function updateFilter(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());

    if (value && value !== "all") {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    // When filters change, always go back to page 1
    params.delete("page");

    router.push(`${pathname}?${params.toString()}`);
  }

  function clearFilters() {
    const params = new URLSearchParams();

    const query = searchParams.get("query");

    // Keep text search if there is one
    if (query) {
      params.set("query", query);
    }

    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <aside className="w-full rounded-2xl border border-gray-200 bg-white p-5 shadow-sm lg:w-64 lg:shrink-0">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-900">Filters</h2>

        <button
          type="button"
          onClick={clearFilters}
          className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
        >
          Clear
        </button>
      </div>

      {/* Category */}
      <div className="border-b border-gray-100 pb-5">
        <h3 className="mb-3 font-semibold text-gray-900">Category</h3>

        <div className="space-y-2">
          {[
            ["all", "All Categories"],
            ["T-Shirts", "T-Shirts"],
            ["Jeans", "Jeans"],
            ["Shoes", "Shoes"],
            ["Wrist Watches", "Wrist Watches"],
          ].map(([value, label]) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-3 text-sm text-gray-600"
            >
              <input
                type="radio"
                name="category"
                value={value}
                checked={
                  (searchParams.get("category") || "all") === value
                }
                onChange={(e) =>
                  updateFilter("category", e.target.value)
                }
                className="h-4 w-4 accent-indigo-600"
              />

              {label}
            </label>
          ))}
        </div>
      </div>

      {/* Price */}
      <div className="border-b border-gray-100 py-5">
        <h3 className="mb-3 font-semibold text-gray-900">Price</h3>

        <div className="space-y-2">
          {[
            ["all", "All Prices"],
            ["0-50", "Under $50"],
            ["50-100", "$50 – $100"],
            ["100-200", "$100 – $200"],
            ["200-999999", "$200+"],
          ].map(([value, label]) => {
            const currentMin = searchParams.get("minPrice") || "";
            const currentMax = searchParams.get("maxPrice") || "";

            let checked = value === "all";

            if (value !== "all") {
              const [min, max] = value.split("-");

              checked =
                currentMin === min &&
                currentMax === max;
            }

            return (
              <label
                key={value}
                className="flex cursor-pointer items-center gap-3 text-sm text-gray-600"
              >
                <input
                  type="radio"
                  name="price"
                  checked={checked}
                  onChange={() => {
                    const params = new URLSearchParams(
                      searchParams.toString()
                    );

                    params.delete("page");

                    if (value === "all") {
                      params.delete("minPrice");
                      params.delete("maxPrice");
                    } else {
                      const [min, max] = value.split("-");

                      params.set("minPrice", min);
                      params.set("maxPrice", max);
                    }

                    router.push(
                      `${pathname}?${params.toString()}`
                    );
                  }}
                  className="h-4 w-4 accent-indigo-600"
                />

                {label}
              </label>
            );
          })}
        </div>
      </div>

      {/* Rating */}
      <div className="border-b border-gray-100 py-5">
        <h3 className="mb-3 font-semibold text-gray-900">
          Customer Rating
        </h3>

        <div className="space-y-2">
          {[
            ["all", "All Ratings"],
            ["4", "⭐ 4+"],
            ["3", "⭐ 3+"],
          ].map(([value, label]) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-3 text-sm text-gray-600"
            >
              <input
                type="radio"
                name="rating"
                value={value}
                checked={
                  (searchParams.get("rating") || "all") === value
                }
                onChange={(e) =>
                  updateFilter(
                    "rating",
                    e.target.value
                  )
                }
                className="h-4 w-4 accent-indigo-600"
              />

              {label}
            </label>
          ))}
        </div>
      </div>

      {/* Sort */}
      <div className="pt-5">
        <label
          htmlFor="sort"
          className="mb-2 block font-semibold text-gray-900"
        >
          Sort By
        </label>

        <select
          id="sort"
          value={searchParams.get("sort") || "newest"}
          onChange={(e) =>
            updateFilter("sort", e.target.value)
          }
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        >
          <option value="newest">Newest</option>
          <option value="best-selling">
            Best Selling
          </option>
          <option value="price-low">
            Price: Low to High
          </option>
          <option value="price-high">
            Price: High to Low
          </option>
          <option value="rating">Top Rated</option>
        </select>
      </div>
    </aside>
  );
}