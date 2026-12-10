import { readFile } from "node:fs/promises";
import { parseEnv } from "node:util";
import { NextRequest } from "next/server";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test, vi } from "vitest";
import AdminPage from "../app/admin/page";
import { proxy } from "../proxy";

vi.mock("next/server", async (importOriginal) => ({
  ...(await importOriginal<typeof import("next/server")>()),
  connection: async () => {},
}));

test("the admin redirects guests and serves the dashboard and decision list to authenticated scripts", async () => {
  let password: string | undefined;
  try {
    password = parseEnv(await readFile(".env.local", "utf8")).ADMIN_PASSWORD;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    password = process.env.ADMIN_PASSWORD;
  }
  if (!password) throw new Error("Set ADMIN_PASSWORD to test admin access.");

  vi.stubEnv("ADMIN_PASSWORD", password);
  try {
    const url = "http://localhost:3000/admin?view=journal";
    const guest = proxy(new NextRequest(url));
    expect(guest.status).toBe(307);
    const login = new URL(guest.headers.get("location")!);
    expect(login.pathname).toBe("/login");
    expect(login.searchParams.get("next")).toBe("/admin?view=journal");

    const authorization = `Basic ${Buffer.from(`admin:${password}`).toString("base64")}`;
    const authenticated = proxy(
      new NextRequest(url, { headers: { authorization } }),
    );
    expect(authenticated.status).toBe(200);
    expect(authenticated.headers.has("location")).toBe(false);

    const params = Promise.resolve({});
    const dashboard = renderToStaticMarkup(
      await AdminPage({ params, searchParams: Promise.resolve({}) }),
    );
    expect(dashboard).toContain("Пульт производства «Завод»");
    expect(dashboard).toContain("Таблица → приложение");
    expect(dashboard).toContain("Требует внимания");
    const html = renderToStaticMarkup(
      await AdminPage({
        params,
        searchParams: Promise.resolve({ view: "documents" }),
      }),
    );
    const decisions = html.match(
      /<ul\b[^>]*\bdata-testid="decisions"[^>]*>([\s\S]*?)<\/ul>/,
    )?.[1];
    expect(decisions).toContain("adopt-spec-driven-company");
  } finally {
    vi.unstubAllEnvs();
  }
});
