import { NextRequest, NextResponse } from "next/server";
import {
  closedMessage,
  hasBasicAuth,
  nowInSeconds,
  renewalWindow,
  sessionCookie,
  sessionExpiry,
  setSession,
} from "./lib/admin-auth";

export function proxy(request: NextRequest) {
  const password = process.env.ADMIN_PASSWORD;
  if (!password)
    return new NextResponse(closedMessage, {
      status: request.method === "GET" ? 200 : 401,
      headers: { "Cache-Control": "private, no-store" },
    });

  const expiry = sessionExpiry(
    request.cookies.get(sessionCookie)?.value,
    password,
  );
  if (
    expiry !== null ||
    hasBasicAuth(request.headers.get("authorization"), password)
  ) {
    const response = NextResponse.next();
    response.headers.set("Cache-Control", "private, no-store");
    if (expiry !== null && expiry - nowInSeconds() <= renewalWindow) {
      setSession(response, request, password);
    }
    return response;
  }

  if (request.method !== "GET") return new NextResponse(null, { status: 401 });

  const login = new URL("/login", request.url);
  login.searchParams.set(
    "next",
    request.nextUrl.pathname + request.nextUrl.search,
  );
  return NextResponse.redirect(login);
}

export const config = {
  matcher: "/admin/:path*",
};
