import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface CategoriesSectionProps {
  categories: {
    name: string;
    image: string;
  }[];
}

export default function CategoriesSection({ categories }: CategoriesSectionProps) {
  return (
    <>

      <div className="mb-6 grid grid-cols-3 items-center">
        {/* Left */}
        <div className="text-left">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">Explore</p>
        </div>

        {/* Center */}
        <h2 className="text-center text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">Shop by Category</h2>

        {/* Right */}
        <div className="text-right">
          <Link href="/products" className="text-sm font-semibold text-indigo-600 transition hover:text-indigo-800">
            View All →
          </Link>
        </div>
      </div>

      <p className="mb-6 text-center text-sm text-gray-500 sm:text-base">Find something perfect for your style.</p>

      {/* Categories */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {categories.map((category) => (
          <Link
            key={category.name}
            href={`/products?category=${encodeURIComponent(category.name)}`}
            className="group relative overflow-hidden rounded-2xl bg-gray-100"
          >
            <div className="relative aspect-[4/3]">
              <Image
                src={category.image}
                alt={category.name}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-white">{category.name}</h3>

                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-gray-900 opacity-0 transition-all duration-300 group-hover:opacity-100">
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Mobile View All */}
      <div className="mt-6 sm:hidden">
        <Link
          href="/products"
          className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 py-3 text-sm font-semibold text-gray-900 transition hover:bg-gray-50"
        >
          View All Categories
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </>
  );
}
