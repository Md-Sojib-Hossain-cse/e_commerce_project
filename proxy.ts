import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

const AUTH_ROUTES = ["/auth/login", "/auth/register"]
const PROTECTED_ROUTES = [
  "/dashboard",
  "/profile",
  "/account",
  "/wishlist",
  "/checkout",
]

export async function proxy(request: NextRequest) {
  const pathName = request.nextUrl.pathname
  const accessToken = request.cookies.get("accessToken")?.value
  const refreshToken = request.cookies.get("refreshToken")?.value
  const hasSessionCookie = Boolean(accessToken || refreshToken)
  const isAuthRoute = AUTH_ROUTES.some(
    (route) => pathName === route || pathName.startsWith(route + "/")
  )
  const isProtectedRoute = PROTECTED_ROUTES.some(
    (route) => pathName === route || pathName.startsWith(route + "/")
  )

  if (hasSessionCookie && isAuthRoute) {
    return NextResponse.redirect(new URL("/dashboard", request.url))
  }

  if (isProtectedRoute && !hasSessionCookie) {
    const loginUrl = new URL("/auth/login", request.url)
    loginUrl.searchParams.set("returnUrl", pathName)
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

// Alternatively, you can use a default export:
// export default function proxy(request: NextRequest) { ... }

export const config = {
  matcher: [
    // '/dashboard/:path*',
    // '/technician-dashboard/:path*'
    "/((?!api|_next/static|favicon.ico|_next/image|.*\\.png$).*)",
  ],
}
