import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import type { NextRequest, NextResponse } from "next/server";

const day = 24 * 60 * 60;
const sessionDuration = 90 * day;
export const renewalWindow = 30 * day;
export const sessionCookie = "admin_session";
export const closedMessage = "closed: set ADMIN_PASSWORD";

export function nowInSeconds() {
  return Math.floor(Date.now() / 1000);
}

function signature(expiry: string, password: string) {
  return createHmac("sha256", password).update(expiry).digest("hex");
}

export function passwordMatches(candidate: string, password: string) {
  const digest = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(digest(candidate), digest(password));
}

export function hasBasicAuth(header: string | null, password: string) {
  const encoded = header?.match(/^Basic ([A-Za-z0-9+/]+={0,2})$/i)?.[1];
  if (!encoded) return false;

  const credentials = Buffer.from(encoded, "base64").toString("utf8");
  const separator = credentials.indexOf(":");
  return (
    separator >= 0 &&
    passwordMatches(credentials.slice(separator + 1), password)
  );
}

export function sessionExpiry(value: string | undefined, password: string) {
  const match = value?.match(/^(\d+)\.([a-f0-9]{64})$/);
  if (!match) return null;

  const [, expiry, signed] = match;
  const seconds = Number(expiry);
  return Number.isSafeInteger(seconds) &&
    seconds > nowInSeconds() &&
    timingSafeEqual(
      Buffer.from(signed, "hex"),
      Buffer.from(signature(expiry, password), "hex"),
    )
    ? seconds
    : null;
}

function cookieOptions(request: NextRequest) {
  return {
    httpOnly: true,
    secure: !["localhost", "127.0.0.1", "[::1]"].includes(
      request.nextUrl.hostname,
    ),
    sameSite: "lax" as const,
    path: "/",
  };
}

export function setSession(
  response: NextResponse,
  request: NextRequest,
  password: string,
) {
  const expiry = String(nowInSeconds() + sessionDuration);
  response.cookies.set(
    sessionCookie,
    `${expiry}.${signature(expiry, password)}`,
    {
      ...cookieOptions(request),
      maxAge: sessionDuration,
    },
  );
}

export function clearSession(response: NextResponse, request: NextRequest) {
  response.cookies.set(sessionCookie, "", {
    ...cookieOptions(request),
    maxAge: 0,
  });
}

export function adminReturnPath(value: unknown) {
  const fallback = "/admin";
  if (
    typeof value !== "string" ||
    !value.startsWith("/") ||
    /^\/[/\\]/.test(value)
  ) {
    return fallback;
  }

  const url = new URL(value, "http://localhost");
  if (
    url.origin !== "http://localhost" ||
    !(url.pathname === "/admin" || url.pathname.startsWith("/admin/"))
  ) {
    return fallback;
  }
  return url.pathname + url.search;
}
