"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";

const categories = [
  {
    name: "T-Shirts",
    value: "T-Shirts",
  },
  {
    name: "Jeans",
    value: "Jeans",
  },
  {
    name: "Shoes",
    value: "Shoes",
  },
  {
    name: "Watches",
    value: "Wrist Watches",
  },
];

export default function Navigation() {
  return (
    <nav className="hidden items-center gap-8 md:flex">
      {/* Home */}
      <Link
        href="/"
        className="font-medium text-gray-700 transition hover:text-indigo-600"
      >
        Home
      </Link>

      {/* Shop */}
      <Link
        href="/products"
        className="font-medium text-gray-700 transition hover:text-indigo-600"
      >
        Shop
      </Link>

      {/* Categories */}
      <div className="group relative">
        <button className="flex items-center gap-1 font-medium text-gray-700 transition hover:text-indigo-600">
          Categories
          <ChevronDown className="h-4 w-4 transition group-hover:rotate-180" />
        </button>

        {/* Dropdown */}
        <div className="invisible absolute left-0 top-full z-50 w-52 translate-y-2 rounded-xl border border-gray-100 bg-white p-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={`/products?category=${encodeURIComponent(category.value)}`}
              className="block rounded-lg px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-indigo-50 hover:text-indigo-600"
            >
              {category.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Deals */}
      <Link
        href="/products?tag=todays-deal"
        className="font-medium text-gray-700 transition hover:text-indigo-600"
      >
        Deals
      </Link>

      {/* Contact */}
      <Link
        href="/contact"
        className="font-medium text-gray-700 transition hover:text-indigo-600"
      >
        Contact
      </Link>
    </nav>
  );
}