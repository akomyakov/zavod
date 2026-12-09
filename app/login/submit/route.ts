import { NextRequest, NextResponse } from "next/server";
import {
  adminReturnPath,
  closedMessage,
  passwordMatches,
  setSession,
} from "../../../lib/admin-auth";

export async function POST(request: NextRequest) {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return new NextResponse(closedMessage, { status: 401 });

  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) {
    return new NextResponse(null, { status: 403 });
  }

  const form = await request.formData().catch(() => null);
  if (!form) return new NextResponse(null, { status: 400 });

  const next = adminReturnPath(form.get("next"));
  const candidate = form.get("password");
  if (typeof candidate !== "string" || !passwordMatches(candidate, password)) {
    const login = new URL("/login", request.url);
    login.searchParams.set("next", next);
    login.searchParams.set("error", "password");
    return NextResponse.redirect(login, 303);
  }

  const response = NextResponse.redirect(new URL(next, request.url), 303);
  setSession(response, request, password);
  return response;
}
