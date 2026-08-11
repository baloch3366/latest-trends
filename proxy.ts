
import NextAuth from "next-auth"
import { NextResponse } from "next/server"
import { authConfig } from "@/auth.config"

const { auth } = NextAuth(authConfig)

// Protected routes and required roles (null = any logged-in user)
const protectedRoutes: Record<string, string | null> = {
  "/checkout": null,
  "/dashboard": null,
  "/admin": "admin",
  "/moderator": "moderator",
}

// Routes that logged-in users should not access
const authRoutes = ["/login", "/register", "/signIn", "/forgot-password", "/reset-password"]

export default auth((req) => {
  const isLoggedIn = !!req.auth
  const user = req.auth?.user
  const userRole = user?.role as string | undefined
  const pathname = req.nextUrl.pathname

  // 1. Protected route check
  const matchedRoute = Object.keys(protectedRoutes).find((route) =>
    pathname.startsWith(route)
  )

  if (matchedRoute) {
    if (!isLoggedIn) {
      const loginUrl = new URL("/signIn", req.url)
      loginUrl.searchParams.set("callbackUrl", pathname)
      return NextResponse.redirect(loginUrl)
    }

    const requiredRole = protectedRoutes[matchedRoute]
    if (requiredRole && userRole !== requiredRole) {
      return NextResponse.redirect(new URL("/unauthorized", req.url))
    }
  }

  // 2. Redirect logged-in users away from auth pages
  const isOnAuthRoute = authRoutes.some((route) => pathname.startsWith(route))

  if (isOnAuthRoute && isLoggedIn) {
    const callbackUrl = req.nextUrl.searchParams.get("callbackUrl")
    const redirectTo =
      callbackUrl && callbackUrl.startsWith("/") ? callbackUrl : "/"
    return NextResponse.redirect(new URL(redirectTo, req.url))
  }

  // 3. Attach user info to headers for server components
  const response = NextResponse.next()

  if (isLoggedIn && user) {
    response.headers.set("x-user-id", user.id ?? "")
    response.headers.set("x-user-role", userRole ?? "")
    response.headers.set("x-user-email", user.email ?? "")
  }

  response.headers.set("x-pathname", pathname)

  return response
})

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js)$).*)",
  ],
}

