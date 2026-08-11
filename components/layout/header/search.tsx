

import { SearchIcon } from "lucide-react";
import { GetAllCategoriesAction } from "@/app/actions/product-action";
import { Input } from "@/components/ui/input";

export default async function Search() {
  const categories = await GetAllCategoriesAction();

  return (
    <form
      action="/products"
      className="flex h-11 w-full overflow-hidden rounded-full border border-gray-200 bg-white shadow-sm transition focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-100"
    >
      {/* Category */}

      <select
        name="category"
        className="w-36 border-r border-gray-200 bg-gray-50 px-4 text-sm outline-none"
      >
        <option value="all">All</option>

        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>

      {/* Search */}

      <Input
        name="query"
        type="search"
        placeholder="Search products..."
        className="border-0 shadow-none focus-visible:ring-0"
      />

      {/* Button */}

      <button
        type="submit"
        className="flex w-14 items-center justify-center bg-indigo-600 text-white transition hover:bg-indigo-700"
      >
        <SearchIcon className="h-5 w-5" />
      </button>
    </form>
  );
}