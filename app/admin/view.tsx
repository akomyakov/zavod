import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { readDecisions, type readCheckResult } from "../../lib/project-docs";

type AdminViewProps = {
  overview: string;
  journal: string;
  check: Awaited<ReturnType<typeof readCheckResult>>;
  preview?: boolean;
};

export function AdminView({
  overview,
  journal,
  check,
  preview = false,
}: AdminViewProps) {
  return (
    <main className="mx-auto max-w-3xl space-y-8 px-6 py-10 leading-relaxed">
      <Link href="/admin">← Пульт «Завода»</Link>
      <header className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold">Документы</h1>
        {!preview && (
          <form action="/logout" method="post">
            <button className="cursor-pointer text-blue-700 underline">
              Выйти
            </button>
          </form>
        )}
      </header>
      {!preview && (
        <section>
          <h2 className="text-xl font-semibold">Последняя проверка</h2>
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
            <p>Проверка ещё не запускалась.</p>
          )}
        </section>
      )}
      <section>
        <h2 className="text-xl font-semibold">Решения</h2>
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
      <section className="markdown" aria-label="Обзор проекта">
        <ReactMarkdown>{overview}</ReactMarkdown>
      </section>
      <section className="markdown" aria-label="Журнал решений">
        <ReactMarkdown>{journal}</ReactMarkdown>
      </section>
    </main>
  );
}
