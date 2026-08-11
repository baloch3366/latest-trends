
import Link from "next/link";
import { Menu, X, ChevronRight, UserCircle, Package, Heart, Headphones } from "lucide-react";
import { auth } from "@/auth";
import { logout } from "@/app/actions/auth-action";

import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerClose,
} from "@/components/ui/drawer";

export default async function MobileMenu({
  categories,
}: {
  categories: string[];
}) {
  const session = await auth();

  return (
    <Drawer direction="left">
      <DrawerTrigger asChild>
        <Button
          variant="ghost"
          className="flex items-center gap-2 text-gray-700 hover:bg-gray-100"
        >
          <Menu className="h-6 w-6" />
          <span className="font-medium hidden sm:block">Menu</span>
        </Button>
      </DrawerTrigger>

      <DrawerContent className="h-full max-w-sm rounded-r-2xl rounded-l-none">
        {/* Header */}

        <DrawerHeader className="border-b">
          <div className="flex items-center justify-between">
            <DrawerTitle>Browse</DrawerTitle>

            <DrawerClose asChild>
              <Button variant="ghost" size="icon">
                <X className="h-5 w-5" />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>

        {/* User */}

        <div className="flex items-center gap-3 border-b px-6 py-5">
          <div className="rounded-full bg-indigo-100 p-3">
            <UserCircle className="h-8 w-8 text-indigo-600" />
          </div>

          <div>
            <p className="text-xs text-gray-500">
              {session ? "Welcome Back" : "Hello"}
            </p>

            <p className="font-semibold">
              {session?.user.name ?? "Sign In"}
            </p>
          </div>
        </div>

        {/* Categories */}

        <div className="flex-1 overflow-y-auto py-3">
          <h3 className="px-6 pb-3 text-xs font-bold uppercase tracking-wider text-gray-500">
            Browse Categories
          </h3>

          {categories.map((category) => (
            <DrawerClose asChild key={category}>
              <Link
                href={`/products?category=${encodeURIComponent(category)}`}
                className="group mx-3 flex items-center justify-between rounded-xl px-4 py-3 transition hover:bg-indigo-50"
              >
                <span className="font-medium">{category}</span>

                <ChevronRight className="h-4 w-4 text-gray-400 transition group-hover:translate-x-1 group-hover:text-indigo-600" />
              </Link>
            </DrawerClose>
          ))}
        </div>

        {/* Quick Links */}

        <div className="border-t py-4">
          <h3 className="px-6 pb-3 text-xs font-bold uppercase tracking-wider text-gray-500">
            Quick Links
          </h3>

          <div className="space-y-1">

            <DrawerClose asChild>
              <Link
                href="/account"
                className="mx-3 flex items-center gap-3 rounded-xl px-4 py-3 hover:bg-gray-100"
              >
                <UserCircle className="h-5 w-5" />
                Your Account
              </Link>
            </DrawerClose>

            <DrawerClose asChild>
              <Link
                href="/account/orders"
                className="mx-3 flex items-center gap-3 rounded-xl px-4 py-3 hover:bg-gray-100"
              >
                <Package className="h-5 w-5" />
                Orders
              </Link>
            </DrawerClose>

            <DrawerClose asChild>
              <Link
                href="/wishlist"
                className="mx-3 flex items-center gap-3 rounded-xl px-4 py-3 hover:bg-gray-100"
              >
                <Heart className="h-5 w-5" />
                Wishlist
              </Link>
            </DrawerClose>

            <DrawerClose asChild>
              <Link
                href="/customer-service"
                className="mx-3 flex items-center gap-3 rounded-xl px-4 py-3 hover:bg-gray-100"
              >
                <Headphones className="h-5 w-5" />
                Customer Service
              </Link>
            </DrawerClose>

            {session ? (
              <form action={logout}>
                <Button
                  variant="ghost"
                  className="mx-3 mt-2 w-[calc(100%-24px)] justify-start rounded-xl text-red-600 hover:bg-red-50 hover:text-red-700"
                >
                  Sign Out
                </Button>
              </form>
            ) : (
              <DrawerClose asChild>
                <Link
                  href="/sign-in"
                  className="mx-3 mt-2 block rounded-xl bg-indigo-600 px-4 py-3 text-center font-medium text-white hover:bg-indigo-700"
                >
                  Sign In
                </Link>
              </DrawerClose>
            )}
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
}