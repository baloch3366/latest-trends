
import { logout } from "@/app/actions/auth-action";
import { auth } from "@/auth";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import {
  UserCircle2,
  Package,
  LayoutDashboard,
  LogOut,
  ChevronDown,
} from "lucide-react";

import Link from "next/link";

export default async function UserButton() {
  const session = await auth();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="flex items-center gap-2 rounded-full border border-gray-200 px-3 py-2 transition hover:border-indigo-500 hover:bg-gray-50">
          <UserCircle2 className="h-8 w-8 text-indigo-600" />

          <div className="hidden md:flex flex-col items-start leading-none">
            <span className="text-xs text-gray-500">
              {session ? "Hi," : "Welcome"}
            </span>

            <span className="font-medium">
              {session ? session.user.name : "Sign In"}
            </span>
          </div>

          <ChevronDown className="hidden h-4 w-4 text-gray-400 md:block" />
        </button>
      </DropdownMenuTrigger>

      {session ? (
        <DropdownMenuContent
          align="end"
          className="w-64 rounded-xl p-2"
        >
          <DropdownMenuLabel>
            <div className="space-y-1">
              <p className="font-semibold">{session.user.name}</p>

              <p className="text-xs text-muted-foreground">
                {session.user.email}
              </p>
            </div>
          </DropdownMenuLabel>

          <DropdownMenuSeparator />

          <DropdownMenuGroup>
            <Link href="/account">
              <DropdownMenuItem>
                <UserCircle2 className="mr-2 h-4 w-4" />
                My Account
              </DropdownMenuItem>
            </Link>

            <Link href="/account/orders">
              <DropdownMenuItem>
                <Package className="mr-2 h-4 w-4" />
                My Orders
              </DropdownMenuItem>
            </Link>

            {session.user.role === "Admin" && (
              <Link href="/admin/overview">
                <DropdownMenuItem>
                  <LayoutDashboard className="mr-2 h-4 w-4" />
                  Admin Dashboard
                </DropdownMenuItem>
              </Link>
            )}
          </DropdownMenuGroup>

          <DropdownMenuSeparator />

          <form action={logout}>
            <Button
              variant="ghost"
              className="w-full justify-start text-red-600 hover:bg-red-50 hover:text-red-700"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Sign Out
            </Button>
          </form>
        </DropdownMenuContent>
      ) : (
        <DropdownMenuContent
          align="end"
          className="w-64 rounded-xl p-4"
        >
          <p className="mb-4 text-sm text-gray-600">
            Sign in to view your orders, wishlist, and account.
          </p>

          <Link
            href="/sign-in"
            className={cn(buttonVariants(), "w-full")}
          >
            Sign In
          </Link>

          <p className="mt-4 text-center text-sm">
            New customer?{" "}
            <Link
              href="/sign-up"
              className="font-medium text-indigo-600 hover:underline"
            >
              Create an account
            </Link>
          </p>
        </DropdownMenuContent>
      )}
    </DropdownMenu>
  );
}