import { adminReturnPath, closedMessage } from "../../lib/admin-auth";

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const { next, error } = await searchParams;

  if (!process.env.ADMIN_PASSWORD) {
    return <main className="mx-auto max-w-sm px-6 py-12">{closedMessage}</main>;
  }

  return (
    <main className="mx-auto max-w-sm space-y-4 px-6 py-12 leading-relaxed">
      <h1 className="text-3xl font-semibold">Admin sign in</h1>
      {error === "password" && <p role="alert">Incorrect password.</p>}
      <form className="grid gap-3" action="/login/submit" method="post">
        <input type="hidden" name="next" value={adminReturnPath(next)} />
        <label htmlFor="password">Password</label>
        <input
          className="rounded border border-slate-400 px-3 py-2"
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
        />
        <button className="w-fit cursor-pointer rounded bg-slate-900 px-4 py-2 text-white">
          Sign in
        </button>
      </form>
    </main>
  );
}
