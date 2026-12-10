import Link from "next/link";
import { readDoc } from "../lib/project-docs";

export default async function HomePage() {
  const overview = await readDoc("README");
  const name = overview.match(/^# (.+)$/m)?.[1];
  const description = overview.match(
    /^## (?:Что это за проект|What this is)\r?\n\s*([^\r\n]+)/m,
  )?.[1];

  return (
    <main className="mx-auto max-w-3xl space-y-4 px-6 py-12 leading-relaxed">
      <h1 className="text-4xl font-semibold">{name}</h1>
      <p>{description}</p>
      <Link href="/admin" prefetch={false}>
        Админка
      </Link>
    </main>
  );
}
