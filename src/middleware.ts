import { NextRequest } from "next/server";

export const middleware = (request: NextRequest) => {
  // Check for either SId cookie (custom auth) or NextAuth session cookie
  const isAuthenticated =
    request.cookies.get("SId") || request.cookies.get("authjs.session-token");

  if (isAuthenticated) {
    if (
      request.nextUrl.pathname === "/login" ||
      request.nextUrl.pathname === "/register"
    ) {
      return Response.redirect(new URL("/", request.nextUrl.origin));
    }
  } else if (request.nextUrl.pathname === "/") {
    return Response.redirect(new URL("/login", request.nextUrl.origin));
  }
};

export const config = {
  matcher: ["/", "/login", "/register"],
};
