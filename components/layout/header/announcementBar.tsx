import Link from "next/link";

export default function AnnouncementBar() {
  return (
    <div className="bg-slate-900 text-white">
      <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <p className="text-xs sm:text-sm">
          🚚 Free shipping on orders over{" "}
          <span className="font-semibold text-amber-300">$100</span>
        </p>

        <div className="hidden items-center gap-6 text-sm md:flex">
          <Link
            href="/track-order"
            className="transition-colors hover:text-amber-300"
          >
            Track Order
          </Link>

          <Link
            href="/support"
            className="transition-colors hover:text-amber-300"
          >
            Support
          </Link>

          <Link
            href="/offers"
            className="transition-colors hover:text-amber-300"
          >
            Offers
          </Link>
        </div>
      </div>
    </div>
  );
}