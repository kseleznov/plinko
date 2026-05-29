import { type NextRequest, NextResponse } from "next/server";
import { ROUTES } from "@/shared/config/routes";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const refreshToken = request.cookies.get("refreshToken");

  function redirect(path: string) {
    return NextResponse.redirect(new URL(path, request.url));
  }

  if (
    refreshToken &&
    (pathname === ROUTES.SIGN_IN ||
      pathname === ROUTES.SIGN_UP ||
      pathname === "/")
  ) {
    return redirect(ROUTES.GAME);
  }

  if (!refreshToken && !pathname.includes("auth")) {
    return redirect(ROUTES.SIGN_IN);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
