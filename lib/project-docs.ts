import { readFile } from "node:fs/promises";
import { join } from "node:path";

export function readDoc(name: "README" | "journal") {
  return readFile(join(process.cwd(), "docs", `${name}.md`), "utf8");
}

export function readDecisions(journal: string) {
  return Array.from(
    journal.matchAll(
      /^#{1,6}\s+(\d{4}-\d{2}-\d{2}(?: \d{2}:\d{2})?)\s+·[^\r\n]*?⚖️\s*([^\r\n·]+)(?:\s*·\s*([^\r\n]+))?/gm,
    ),
    ([, date, name, title]) => ({ date, name: name.trim(), title }),
  );
}

export async function readCheckResult() {
  try {
    const { status, time } = JSON.parse(
      await readFile(join(process.cwd(), ".check-result.json"), "utf8"),
    );
    if ((status === "green" || status === "red") && typeof time === "string") {
      return { status, time };
    }
  } catch (error) {
    if (
      !(error instanceof SyntaxError) &&
      (error as NodeJS.ErrnoException).code !== "ENOENT"
    ) {
      throw error;
    }
  }
  return null;
}
