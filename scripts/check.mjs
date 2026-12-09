import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function run(packageName, args, binName = packageName) {
  const directory = join(process.cwd(), "node_modules", packageName);
  const { bin } = JSON.parse(
    readFileSync(join(directory, "package.json"), "utf8"),
  );
  const executable = typeof bin === "string" ? bin : bin[binName];
  const result = spawnSync(
    process.execPath,
    [join(directory, executable), ...args],
    {
      stdio: "inherit",
    },
  );
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`${packageName} failed`);
}

function runOnFiles(packageName, flags, files) {
  let batch = [];
  let length = 0;
  for (const file of files) {
    if (length + file.length > 12_000 && batch.length) {
      run(packageName, [...flags, "--", ...batch]);
      batch = [];
      length = 0;
    }
    batch.push(file);
    length += file.length + 3;
  }
  if (batch.length) run(packageName, [...flags, "--", ...batch]);
}

let status = "red";
try {
  const tracked = [
    ...new Set(
      execFileSync("git", ["ls-files", "-z"], {
        encoding: "utf8",
        maxBuffer: 16 * 1024 * 1024,
      }).split("\0"),
    ),
  ]
    .filter((file) => file && existsSync(file))
    .map((file) => `./${file}`);

  runOnFiles("prettier", ["--check", "--ignore-unknown"], tracked);
  runOnFiles(
    "eslint",
    [],
    tracked.filter((file) => /\.(?:[cm]?[jt]s|[jt]sx)$/.test(file)),
  );
  run("next", ["typegen"]);
  run("typescript", ["--noEmit"], "tsc");
  run("vitest", ["run"]);
  status = "green";
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  const temporary = `.check-result.${process.pid}.tmp`;
  writeFileSync(
    temporary,
    JSON.stringify({ status, time: new Date().toISOString() }) + "\n",
  );
  renameSync(temporary, ".check-result.json");
}
