import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const tokenCookie =
    request.cookies.get("auth-token");
  const token = tokenCookie?.value;
  const { pathname } = request.nextUrl;

  // Protected routes
  const protectedRoutes = [
    "/profile",
    "/dashboard",
    "/admin",
    "/events/create",
  ];
  const isProtectedRoute = protectedRoutes.some(
    (route) => pathname.startsWith(route)
  );

  // If the route is protected and user has no token, block access
  if (isProtectedRoute && !token) {
    // Option 1: redirect to home page
    return NextResponse.redirect(
      new URL("/", request.url)
    );

    // Option 2: or just return 403 (Forbidden)
    // return new NextResponse('Access denied', { status: 403 })
  }

  // Allow all other routes
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
