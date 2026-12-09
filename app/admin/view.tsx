import ReactMarkdown from "react-markdown";
import { readDecisions, type readCheckResult } from "../../lib/project-docs";

type AdminViewProps = {
  overview: string;
  journal: string;
  check: Awaited<ReturnType<typeof readCheckResult>>;
};

export function AdminView({ overview, journal, check }: AdminViewProps) {
  return (
    <main className="space-y-8">
      <header className="flex items-center justify-between gap-4">
        <h1 className="text-4xl font-semibold">Admin</h1>
        <form action="/logout" method="post">
          <button className="cursor-pointer text-blue-700 underline">
            Sign out
          </button>
        </form>
      </header>
      <section>
        <h2 className="text-xl font-semibold">Last check</h2>
        {check ? (
          <p>
            <strong
              className={
                check.status === "green" ? "text-green-700" : "text-red-700"
              }
            >
              {check.status}
            </strong>{" "}
            <time dateTime={check.time}>{check.time}</time>
          </p>
        ) : (
          <p>No check has run yet.</p>
        )}
      </section>
      <section>
        <h2 className="text-xl font-semibold">Decisions</h2>
        <ul className="list-disc pl-6" data-testid="decisions">
          {readDecisions(journal).map(({ date, name, title }) => (
            <li key={name}>
              <time dateTime={date.replace(" ", "T")}>{date}</time>{" "}
              <strong>{name}</strong>
              {title && <> · {title}</>}
            </li>
          ))}
        </ul>
      </section>
      <section className="markdown" aria-label="Project overview">
        <ReactMarkdown>{overview}</ReactMarkdown>
      </section>
      <section className="markdown" aria-label="Journal">
        <ReactMarkdown>{journal}</ReactMarkdown>
      </section>
    </main>
  );
}
