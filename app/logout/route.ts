import { NextRequest, NextResponse } from "next/server";
import { clearSession } from "../../lib/admin-auth";

function logout(request: NextRequest) {
  const response = NextResponse.redirect(new URL("/login", request.url), 303);
  clearSession(response, request);
  return response;
}

export { logout as GET, logout as POST };
