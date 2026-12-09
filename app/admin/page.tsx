import { connection } from "next/server";
import { AdminView } from "./view";
import { readCheckResult, readDoc } from "../../lib/project-docs";

export default async function AdminPage() {
  await connection();
  const [overview, journal, check] = await Promise.all([
    readDoc("README"),
    readDoc("journal"),
    readCheckResult(),
  ]);
  return <AdminView overview={overview} journal={journal} check={check} />;
}
