import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const sessionId = req.cookies.get("sessionId")?.value;

  if (pathname === "/login") {
    if (sessionId) {
      return NextResponse.redirect(new URL("/challenges", req.url));
    }
    return NextResponse.next();
  }

  if (!sessionId) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
