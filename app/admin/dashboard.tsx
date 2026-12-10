"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import {
  formats,
  metrics,
  needsAttention,
  stages,
  videos,
  type Video,
} from "./dashboard-data";
import styles from "./dashboard.module.css";

type Filter = "all" | "attention" | "today" | "queued";

function Factory() {
  return (
    <svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true">
      <path fill="currentColor" d="M2 19V9l6-3v5l6-3v4l5-3V4h3v15H2z" />
    </svg>
  );
}

function Trend({
  values,
  tone,
  bars = false,
}: {
  values: number[];
  tone: string;
  bars?: boolean;
}) {
  if (values.length < 2) return <span className={styles.muted}>—</span>;
  const max = Math.max(...values);
  const x = (index: number) => 4 + (index * 86) / (values.length - 1);
  const points = values
    .map((value, index) => `${x(index)},${28 - (value / max) * 23}`)
    .join(" ");
  return (
    <svg
      className={styles.trend}
      viewBox="0 0 96 30"
      data-tone={tone}
      aria-hidden="true"
    >
      {bars ? (
        values.map((value, index) => (
          <rect
            key={index}
            x={index * 13 + 4}
            y={28 - (value / max) * 24}
            width="8"
            height={(value / max) * 24}
            fill="currentColor"
            opacity=".36"
          />
        ))
      ) : (
        <>
          <polygon
            points={`4,28 ${points} 90,28`}
            fill="currentColor"
            opacity=".09"
          />
          <polyline
            points={points}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}
    </svg>
  );
}

function Cover({
  video,
  preview = false,
}: {
  video: Video;
  preview?: boolean;
}) {
  return (
    <div
      className={preview ? styles.preview : styles.thumb}
      data-cover={video.color}
      aria-hidden={!preview}
    >
      {preview && <span className={styles.coverKicker}>vibecoding.tech</span>}
      <strong>{video.cover}</strong>
      <span className={styles.coverGraphic}>
        {[23, 36, 34, 57, 78].map((height, index) => (
          <i key={index} style={{ height: `${height}%` }} />
        ))}
      </span>
      {preview && (
        <span className={styles.coverFooter}>
          Кадр из ролика <span>{video.duration} с</span>
        </span>
      )}
    </div>
  );
}

function Metrics() {
  return (
    <section className={styles.metrics} aria-label="Результаты за 7 дней">
      <div className={styles.channel}>
        <strong>
          <span className={styles.instagram} aria-hidden="true" /> Instagram
          Reels
        </strong>
        <span>Последние 7 дней</span>
      </div>
      {metrics.map((metric) => (
        <div key={metric.name} className={styles.metric}>
          <div>
            <div className={styles.metricLabel}>{metric.name}</div>
            <div className={styles.metricValue}>
              {metric.value}
              {metric.unit && <small>{metric.unit}</small>}
            </div>
            <div className={styles.metricDetail} data-tone={metric.tone}>
              {metric.detail}
            </div>
          </div>
          <Trend values={metric.trend} tone={metric.tone} bars={metric.bars} />
        </div>
      ))}
    </section>
  );
}

function FormatTable({ openFormat }: { openFormat: (name: string) => void }) {
  return (
    <section
      id="formats"
      className={styles.panel}
      aria-labelledby="formats-title"
    >
      <div className={styles.panelHeading}>
        <h2 id="formats-title">
          Форматы <span>· Что повторять</span>
        </h2>
        <span className={styles.muted}>Первые 72 часа</span>
      </div>
      <div className={styles.tableScroll}>
        <table className={styles.formatTable}>
          <thead>
            <tr>
              <th scope="col">Формат</th>
              <th scope="col">Выпуски</th>
              <th scope="col">Визиты / 1 000</th>
              <th scope="col">Ср. просмотр</th>
              <th scope="col">Динамика</th>
              <th scope="col">Дальше</th>
            </tr>
          </thead>
          <tbody>
            {formats.map((format) => (
              <tr key={format.name}>
                <th scope="row">
                  <button
                    className={styles.textButton}
                    onClick={() => openFormat(format.name)}
                  >
                    {format.name}
                  </button>
                </th>
                <td>{format.count}</td>
                <td>{format.visits}</td>
                <td>{format.time}</td>
                <td>
                  <Trend values={format.trend} tone={format.tone} />
                </td>
                <td>{format.next}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={styles.tableNote}>
        Визиты на 1 000 просмотров · оценка по размеченным ссылкам
      </p>
    </section>
  );
}

function VideoDetails({
  video,
  update,
}: {
  video: Video;
  update: (changes: Partial<Video>, message: string) => void;
}) {
  const [revision, setRevision] = useState(false);
  const stage = stages[video.stage];

  function sendRevision(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const note = String(
      new FormData(event.currentTarget).get("note") ?? "",
    ).trim();
    if (!note) return;
    update({ stage: "revision", note }, "Ролик возвращён на доработку");
    setRevision(false);
  }

  return (
    <>
      <div className={styles.panelHeading}>
        <h2 id="video-heading">
          Выбран ролик <span className={styles.mono}>{video.id}</span>
        </h2>
        <span className={styles.muted}>Instagram Reels</span>
      </div>
      <div className={styles.inspectorBody}>
        <h3>{video.title}</h3>
        <div className={styles.details}>
          <Cover video={video} preview />
          <div className={styles.properties}>
            <dl>
              <div>
                <dt>Формат</dt>
                <dd>{video.format}</dd>
              </div>
              <div>
                <dt>Рецепт</dt>
                <dd>{video.recipe}</dd>
              </div>
              <div>
                <dt>Длительность</dt>
                <dd>{video.duration} с</dd>
              </div>
              <div>
                <dt>Выпуск · МСК</dt>
                <dd>
                  {video.day}, {video.time}
                </dd>
              </div>
            </dl>
            <div className={styles.notice} data-tone={stage.tone}>
              <span className={styles.noticeIcon} aria-hidden="true">
                {stage.tone === "green" ? "✓" : "!"}
              </span>
              <div>
                <strong>
                  {video.stage === "review"
                    ? "Нужно согласование"
                    : stage.label}
                </strong>
                <p>
                  {video.note ??
                    ("reason" in stage ? stage.reason : video.summary)}
                </p>
              </div>
            </div>
            {video.stage === "review" && (
              <ul className={styles.validation} aria-label="Проверки ролика">
                <li>✓ Звук</li>
                <li>✓ Титры</li>
                <li>✓ Ссылка</li>
              </ul>
            )}
          </div>
        </div>
        {video.stage === "review" &&
          (revision ? (
            <form className={styles.revision} onSubmit={sendRevision}>
              <label htmlFor="revision-note">Что поправить</label>
              <textarea
                name="note"
                id="revision-note"
                required
                rows={2}
                maxLength={240}
              />
              <div className={styles.actions}>
                <button type="submit" className={styles.primary}>
                  Вернуть на доработку
                </button>
                <button
                  type="button"
                  className={styles.button}
                  onClick={() => setRevision(false)}
                >
                  Отмена
                </button>
              </div>
            </form>
          ) : (
            <div className={styles.actions}>
              <button
                type="button"
                className={styles.primary}
                onClick={() =>
                  update({ stage: "queued" }, "Ролик добавлен в демо-очередь")
                }
              >
                Согласовать и в очередь <span aria-hidden="true">→</span>
              </button>
              <button
                type="button"
                className={styles.button}
                onClick={() => setRevision(true)}
              >
                Вернуть с правкой
              </button>
            </div>
          ))}
        {video.stage === "audio" && (
          <div className={styles.actions}>
            <button
              type="button"
              className={styles.primary}
              onClick={() =>
                update(
                  { stage: "voice" },
                  "Повторная озвучка добавлена в демо-очередь",
                )
              }
            >
              Повторить озвучку
            </button>
          </div>
        )}
        {video.stage === "hook" && (
          <div className={styles.actions}>
            <button
              type="button"
              className={styles.button}
              onClick={() =>
                update(
                  {
                    stage: "review",
                    note: "Начало A: таймер. Ролик готов к согласованию.",
                  },
                  "Выбрано начало A",
                )
              }
            >
              A · Таймер
            </button>
            <button
              type="button"
              className={styles.button}
              onClick={() =>
                update(
                  {
                    stage: "review",
                    note: "Начало B: результат. Ролик готов к согласованию.",
                  },
                  "Выбрано начало B",
                )
              }
            >
              B · Результат
            </button>
          </div>
        )}
      </div>
    </>
  );
}

export function Dashboard({ preview = false }: { preview?: boolean } = {}) {
  const [queue, setQueue] = useState(videos);
  const [selectedId, setSelectedId] = useState("042");
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("priority");
  const [paused, setPaused] = useState(false);
  const [message, setMessage] = useState("");
  const [section, setSection] = useState("Пульт");
  const search = useRef<HTMLInputElement>(null);
  const inspector = useRef<HTMLElement>(null);

  const attention = queue.filter((video) => needsAttention(video.stage));
  const counts = {
    all: queue.length,
    attention: attention.length,
    today: queue.filter((video) => video.day === "Сегодня").length,
    queued: queue.filter((video) => video.stage === "queued").length,
  };
  const filterOptions: { key: Filter; label: string }[] = [
    { key: "all", label: "Все" },
    { key: "attention", label: "Требуют решения" },
    { key: "today", label: "Сегодня" },
    { key: "queued", label: "В очереди" },
  ];
  const needle = query.trim().toLocaleLowerCase("ru");
  const visible = queue.filter((video) => {
    const matchesStage =
      filter === "all" ||
      (filter === "attention" && needsAttention(video.stage)) ||
      (filter === "today" && video.day === "Сегодня") ||
      (filter === "queued" && video.stage === "queued");
    return (
      matchesStage &&
      [video.id, video.title, video.format, stages[video.stage].label]
        .join(" ")
        .toLocaleLowerCase("ru")
        .includes(needle)
    );
  });
  if (sort === "schedule") {
    visible.sort(
      (a, b) =>
        Number(a.day === "Завтра") - Number(b.day === "Завтра") ||
        a.time.localeCompare(b.time),
    );
  } else {
    visible.sort(
      (a, b) =>
        Number(needsAttention(b.stage)) - Number(needsAttention(a.stage)),
    );
  }
  const selected =
    visible.find((video) => video.id === selectedId) ?? visible[0];

  function showVideo(id: string) {
    if (!visible.some((video) => video.id === id)) {
      setQuery("");
      setFilter("all");
    }
    setSelectedId(id);
    inspector.current?.scrollIntoView({ block: "nearest" });
    inspector.current?.focus({ preventScroll: true });
  }

  function goTo(name: string, id: string, nextFilter?: Filter) {
    setSection(name);
    if (nextFilter) setFilter(nextFilter);
    document.getElementById(id)?.scrollIntoView({ block: "start" });
  }

  function updateSelected(changes: Partial<Video>, feedback: string) {
    if (!selected) return;
    setQueue((current) =>
      current.map((video) =>
        video.id === selected.id ? { ...video, ...changes } : video,
      ),
    );
    setMessage(feedback);
  }

  return (
    <div
      id="dashboard-top"
      className={styles.shell}
      lang="ru"
      onKeyDown={(event) => {
        if (
          (event.ctrlKey || event.metaKey) &&
          event.key.toLowerCase() === "k"
        ) {
          event.preventDefault();
          search.current?.focus();
        }
      }}
    >
      <header className={styles.header}>
        <div className={styles.toolbar}>
          <Link className={styles.brand} href={preview ? "/" : "/admin"}>
            <Factory />
            <span>ЗАВОД</span>
          </Link>
          <a
            className={styles.site}
            href="https://vibecoding.tech"
            target="_blank"
            rel="noreferrer"
          >
            vibecoding.tech <span aria-hidden="true">↗</span>
          </a>
          <label className={styles.search}>
            <span aria-hidden="true">⌕</span>
            <input
              ref={search}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              aria-label="Найти ролик, формат или этап"
              placeholder="Найти ролик, формат или этап…"
            />
            <kbd aria-hidden="true">Ctrl K</kbd>
          </label>
          <div className={styles.controls}>
            <span className={styles.demo}>● Демо-данные</span>
            <button
              type="button"
              className={styles.button}
              aria-pressed={paused}
              onClick={() => {
                setPaused(!paused);
                setMessage(
                  paused
                    ? "Демо-очередь возобновлена"
                    : "Демо-очередь приостановлена",
                );
              }}
            >
              <span aria-hidden="true">{paused ? "▷" : "Ⅱ"}</span>{" "}
              {paused ? "Возобновить" : "Пауза"}
            </button>
          </div>
        </div>
        <div className={styles.navBar}>
          <nav aria-label="Разделы админки">
            <button
              className={styles.navItem}
              type="button"
              aria-current={section === "Пульт" ? "page" : undefined}
              onClick={() => goTo("Пульт", "dashboard-top", "all")}
            >
              Пульт
            </button>
            <button
              className={styles.navItem}
              type="button"
              aria-current={section === "Производство" ? "location" : undefined}
              onClick={() => goTo("Производство", "production", "all")}
            >
              Производство
            </button>
            <button
              className={styles.navItem}
              type="button"
              aria-current={section === "Форматы" ? "location" : undefined}
              onClick={() => goTo("Форматы", "formats")}
            >
              Форматы
            </button>
            <button
              className={styles.navItem}
              type="button"
              aria-current={section === "Публикации" ? "location" : undefined}
              onClick={() => goTo("Публикации", "production", "queued")}
            >
              Публикации
            </button>
            <Link
              className={styles.navItem}
              href={preview ? "/documents" : "/admin?view=documents"}
            >
              Документы
            </Link>
          </nav>
          {!preview && (
            <form action="/logout" method="post">
              <button type="submit" className={styles.textButton}>
                Выйти
              </button>
            </form>
          )}
        </div>
      </header>

      <main>
        <h1 className="sr-only">Пульт производства «Завод»</h1>
        <Metrics />
        <div className={styles.workspace}>
          <div className={styles.topGrid}>
            <section
              id="production"
              className={styles.panel}
              aria-labelledby="production-title"
            >
              <div className={styles.panelHeading}>
                <h2 id="production-title">
                  Производство <span>/ {queue.length}</span>
                </h2>
                <span className={styles.attentionCount}>
                  {attention.length > 0 &&
                    `${attention.length} требуют решения`}
                </span>
              </div>
              <div className={styles.filters}>
                <div className={styles.filterButtons}>
                  {filterOptions.map(({ key, label }) => (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={filter === key}
                      onClick={() => setFilter(key)}
                    >
                      {label} <span>{counts[key]}</span>
                    </button>
                  ))}
                </div>
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                  aria-label="Сортировка производства"
                >
                  <option value="priority">По приоритету</option>
                  <option value="schedule">По времени</option>
                </select>
              </div>
              <div className={styles.tableScroll}>
                <table className={styles.queueTable}>
                  <thead>
                    <tr>
                      <th scope="col">Ролик</th>
                      <th scope="col">Формат</th>
                      <th scope="col">Этап</th>
                      <th scope="col">Публикация · МСК</th>
                      <th scope="col">Следующий шаг</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visible.map((video) => {
                      const stage = stages[video.stage];
                      return (
                        <tr
                          key={video.id}
                          data-selected={selected?.id === video.id}
                        >
                          <th scope="row">
                            <button
                              type="button"
                              className={styles.videoButton}
                              aria-pressed={selected?.id === video.id}
                              onClick={() => showVideo(video.id)}
                            >
                              <Cover video={video} />
                              <span className={styles.mono}>{video.id}</span>
                              <span>{video.title}</span>
                            </button>
                          </th>
                          <td>{video.format}</td>
                          <td>
                            <span
                              className={styles.status}
                              data-tone={stage.tone}
                            >
                              <i />
                              {stage.label}
                              {video.progress && ` ${video.progress}%`}
                            </span>
                            {video.progress && (
                              <progress
                                className={styles.progress}
                                value={video.progress}
                                max={100}
                                aria-label={stage.label}
                              />
                            )}
                          </td>
                          <td>
                            {video.day} {video.time}
                          </td>
                          <td>
                            {video.stage === "queued" ? (
                              <span className={styles.muted}>{stage.next}</span>
                            ) : (
                              <button
                                type="button"
                                className={styles.rowAction}
                                data-attention={needsAttention(video.stage)}
                                onClick={() => showVideo(video.id)}
                              >
                                {stage.next} <span aria-hidden="true">→</span>
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                    {visible.length === 0 && (
                      <tr>
                        <td className={styles.empty} colSpan={5}>
                          Ролики не найдены
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
              <div className={styles.tableFooter}>
                <span>
                  Показано {visible.length} из {queue.length}
                </span>
                {(filter !== "all" || query) && (
                  <button
                    className={styles.rowAction}
                    type="button"
                    onClick={() => {
                      setFilter("all");
                      setQuery("");
                    }}
                  >
                    Сбросить фильтры
                  </button>
                )}
              </div>
            </section>
            <section
              ref={inspector}
              tabIndex={-1}
              className={styles.panel}
              aria-label="Карточка выбранного ролика"
            >
              {selected ? (
                <VideoDetails
                  key={selected.id}
                  video={selected}
                  update={updateSelected}
                />
              ) : (
                <p className={styles.empty}>Нет ролика для просмотра</p>
              )}
            </section>
          </div>
          <div className={styles.bottomGrid}>
            <FormatTable
              openFormat={(name) => {
                setQuery(name);
                goTo("Производство", "production", "all");
              }}
            />
            <section className={styles.panel} aria-labelledby="attention-title">
              <div className={styles.panelHeading}>
                <h2 id="attention-title">
                  Требует внимания{" "}
                  <span className={styles.badge}>{attention.length}</span>
                </h2>
              </div>
              <ul className={styles.alerts}>
                {attention.map((video) => {
                  const stage = stages[video.stage];
                  if (!("alert" in stage)) return null;
                  return (
                    <li key={video.id}>
                      <span
                        className={styles.alertIcon}
                        data-tone={stage.tone}
                        aria-hidden="true"
                      >
                        !
                      </span>
                      <div>
                        <strong>
                          <span className={styles.mono}>{video.id}</span> ·{" "}
                          {stage.alert}
                        </strong>
                        <p>{stage.reason}</p>
                      </div>
                      <button
                        className={styles.button}
                        type="button"
                        onClick={() => showVideo(video.id)}
                      >
                        {stage.action}
                      </button>
                    </li>
                  );
                })}
              </ul>
              {attention.length === 0 && (
                <p className={styles.empty}>Все задачи обработаны.</p>
              )}
            </section>
          </div>
        </div>
      </main>

      <footer className={styles.footer}>
        <span className={styles.status} data-tone={paused ? "amber" : "green"}>
          <i />
          {paused ? "Демо-очередь на паузе" : "Режим согласования"}
        </span>
        <span>Изменения до перезагрузки</span>
        <span className={styles.feedback} role="status">
          {message}
        </span>
      </footer>
    </div>
  );
}
