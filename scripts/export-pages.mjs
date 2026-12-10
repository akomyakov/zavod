import { spawnSync } from "node:child_process";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  realpathSync,
  renameSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const project = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const output = join(project, "out");
mkdirSync(output, { recursive: true });
if (realpathSync(output) !== join(realpathSync(project), "out")) {
  throw new Error("Папка экспорта находится за пределами проекта.");
}
const build = mkdtempSync(join(output, "pages-build-"));
const modules = join(project, "node_modules");
const resultDirectory = join(output, "pages");

function copy(source, destination = source) {
  const target = join(build, destination);
  mkdirSync(dirname(target), { recursive: true });
  copyFileSync(join(project, source), target);
}

try {
  for (const file of [
    "package.json",
    "pnpm-lock.yaml",
    "tsconfig.json",
    "app/globals.css",
    "app/favicon.ico",
    "app/admin/dashboard.tsx",
    "app/admin/dashboard-data.ts",
    "app/admin/dashboard.module.css",
    "app/admin/view.tsx",
    "lib/project-docs.ts",
  ])
    copy(file);
  for (const doc of ["README", "journal", "admin", "refs", "pages"]) {
    copy(`docs/${doc}.md`);
    copy(`docs/${doc}.md`, `public/documents/${doc}.md`);
  }

  symlinkSync(modules, join(build, "node_modules"), "junction");
  writeFileSync(
    join(build, "next.config.mjs"),
    `
export default {
  output: "export",
  trailingSlash: true,
  basePath: "/zavod",
  agentRules: false,
  experimental: { agentUpgrade: false },
  turbopack: {
    root: ${JSON.stringify(project)},
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
};
`,
  );
  writeFileSync(
    join(build, "app", "layout.tsx"),
    `
import "./globals.css";
export const metadata = { title: "Завод" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="ru"><body>{children}</body></html>;
}
`,
  );
  writeFileSync(
    join(build, "app", "page.tsx"),
    `
import Link from "next/link";
import { readDoc } from "../lib/project-docs";

export default async function HomePage() {
  const overview = await readDoc("README");
  const description = overview.match(/^## Что это за проект\\r?\\n\\s*([^\\r\\n]+)/m)?.[1];
  return (
    <main className="mx-auto max-w-3xl space-y-4 px-6 py-12 leading-relaxed">
      <h1 className="text-4xl font-semibold">Завод</h1>
      <p>{description}</p>
      <Link href="/admin">Открыть демопульт</Link>
    </main>
  );
}
`,
  );
  writeFileSync(
    join(build, "app", "admin", "page.tsx"),
    `
import { Dashboard } from "./dashboard";
export default function Page() { return <Dashboard preview />; }
`,
  );
  mkdirSync(join(build, "app", "documents"));
  writeFileSync(
    join(build, "app", "documents", "page.tsx"),
    `
import { AdminView } from "../admin/view";
import { readDoc } from "../../lib/project-docs";

export default async function Page() {
  const [overview, journal] = await Promise.all([readDoc("README"), readDoc("journal")]);
  return <AdminView overview={overview} journal={journal} check={null} preview />;
}
`,
  );

  const env = Object.fromEntries(
    Object.entries(process.env).filter(
      ([name]) => !/^(?:admin_password$|(?:next_public_|convex_))/i.test(name),
    ),
  );
  env.NEXT_TELEMETRY_DISABLED = "1";
  const result = spawnSync(
    process.execPath,
    [join(modules, "next", "dist", "bin", "next"), "build"],
    {
      cwd: build,
      env,
      stdio: "inherit",
    },
  );
  if (result.error) throw result.error;
  if (result.status !== 0)
    throw new Error("Статическая сборка Next.js завершилась ошибкой.");

  const built = join(build, "out");
  writeFileSync(join(built, ".nojekyll"), "");
  if (existsSync(resultDirectory)) {
    if (realpathSync(resultDirectory) !== join(realpathSync(output), "pages")) {
      throw new Error("Неверный путь к прежней сборке.");
    }
    renameSync(resultDirectory, join(build, "previous"));
  }
  renameSync(built, resultDirectory);
  console.log("Публичная витрина собрана в out/pages/.");
} finally {
  const fromOutput = relative(realpathSync(output), realpathSync(build));
  if (!fromOutput.startsWith("pages-build-") || fromOutput.includes(sep)) {
    throw new Error("Неверный путь к временной сборке.");
  }
  rmSync(build, { recursive: true });
}
