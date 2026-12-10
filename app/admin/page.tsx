import type { Metadata } from "next";
import { connection } from "next/server";
import { Dashboard } from "./dashboard";
import { AdminView } from "./view";
import { readCheckResult, readDoc } from "../../lib/project-docs";

export const metadata: Metadata = { title: "Пульт · Завод" };

export default async function AdminPage({ searchParams }: PageProps<"/admin">) {
  const { view } = await searchParams;
  if (view !== "documents" && view !== "journal") return <Dashboard />;

  await connection();
  const [overview, journal, check] = await Promise.all([
    readDoc("README"),
    readDoc("journal"),
    readCheckResult(),
  ]);
  return <AdminView overview={overview} journal={journal} check={check} />;
}
