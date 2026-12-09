export const stages = {
  review: {
    label: "На проверке",
    tone: "amber",
    next: "Согласовать",
    alert: "Выпуск ждёт проверки",
    reason: "Первый выпуск по новому рецепту",
    action: "Проверить",
  },
  audio: {
    label: "Ошибка звука",
    tone: "red",
    next: "Повторить озвучку",
    alert: "Не собрана озвучка",
    reason: "Публикация заблокирована",
    action: "Повторить",
  },
  hook: {
    label: "Выбор начала",
    tone: "amber",
    next: "Сравнить A/B",
    alert: "Не выбрано начало",
    reason: "Два варианта готовы",
    action: "Сравнить",
  },
  render: { label: "Рендер", tone: "blue", next: "Детали рендера" },
  queued: { label: "В очереди", tone: "green", next: "Готов к публикации" },
  script: { label: "Сценарий", tone: "gray", next: "Открыть сценарий" },
  edit: { label: "Монтаж", tone: "blue", next: "Детали монтажа" },
  voice: { label: "Озвучка", tone: "blue", next: "Озвучка запрошена" },
  revision: { label: "На доработке", tone: "amber", next: "Посмотреть правку" },
} as const;

export type Stage = keyof typeof stages;
export type AttentionStage = "review" | "audio" | "hook";

export type Video = {
  id: string;
  title: string;
  cover: string;
  color: "mint" | "sand" | "lilac" | "slate";
  format: string;
  stage: Stage;
  day: "Сегодня" | "Завтра";
  time: string;
  duration: number;
  recipe: string;
  summary: string;
  progress?: number;
  note?: string;
};

export const videos: Video[] = [
  {
    id: "042",
    title: "Таблица → приложение",
    cover: "Было. Стало.",
    color: "mint",
    format: "До / После",
    stage: "review",
    day: "Сегодня",
    time: "18:30",
    duration: 22,
    recipe: "v3",
    summary:
      "Показать, как рабочая таблица превращается в приложение с понятной аналитикой.",
  },
  {
    id: "041",
    title: "Ошибка новичка",
    cover: "Ошибка новичка",
    color: "sand",
    format: "Разбор",
    stage: "audio",
    day: "Сегодня",
    time: "18:10",
    duration: 28,
    recipe: "v2",
    summary:
      "Разобрать типичную ошибку в первом запросе к агенту и показать исправление.",
  },
  {
    id: "043",
    title: "Один запрос",
    cover: "Один запрос",
    color: "lilac",
    format: "Эксперимент",
    stage: "render",
    day: "Сегодня",
    time: "19:10",
    duration: 25,
    recipe: "v1",
    progress: 77,
    summary: "Сравнить исходный запрос и рабочий прототип на экране.",
  },
  {
    id: "044",
    title: "Миф про ИИ",
    cover: "Миф про ИИ",
    color: "slate",
    format: "Миф / Факт",
    stage: "queued",
    day: "Сегодня",
    time: "20:00",
    duration: 19,
    recipe: "v2",
    summary: "Проверить, помогает ли ИИ поддерживать код после первой сборки.",
  },
  {
    id: "045",
    title: "Челлендж: 20 минут",
    cover: "20 минут",
    color: "sand",
    format: "Челлендж",
    stage: "hook",
    day: "Сегодня",
    time: "21:00",
    duration: 31,
    recipe: "v2",
    summary:
      "Сравнить начало с таймером и начало, которое сразу показывает результат.",
  },
  {
    id: "046",
    title: "Приложение для себя",
    cover: "Для себя",
    color: "mint",
    format: "До / После",
    stage: "script",
    day: "Завтра",
    time: "12:00",
    duration: 24,
    recipe: "v3",
    summary:
      "Показать личный инструмент, который автоматизирует повторяющуюся задачу.",
  },
  {
    id: "047",
    title: "Три коротких шага",
    cover: "Три шага",
    color: "lilac",
    format: "Разбор",
    stage: "queued",
    day: "Завтра",
    time: "15:00",
    duration: 27,
    recipe: "v2",
    summary: "Провести зрителя от задачи к первому запуску через три шага.",
  },
  {
    id: "048",
    title: "Первый прототип",
    cover: "Прототип",
    color: "slate",
    format: "Эксперимент",
    stage: "edit",
    day: "Завтра",
    time: "17:00",
    duration: 30,
    recipe: "v1",
    progress: 40,
    summary: "Показать первый рабочий экран и одну следующую доработку.",
  },
];

export const metrics = [
  {
    name: "Визиты на сайт",
    value: "1 284",
    detail: "+18% к прошлой неделе · UTM",
    tone: "green",
    trend: [2, 4, 6, 8, 9, 12, 14],
  },
  {
    name: "Заявки",
    value: "12",
    detail: "+33% к прошлой неделе",
    tone: "green",
    trend: [2, 4, 3, 5, 6, 7, 11],
  },
  {
    name: "Опубликовано",
    value: "28",
    unit: "роликов",
    detail: "За 7 дней",
    tone: "gray",
    trend: [2, 3, 4, 4, 6, 8, 9],
    bars: true,
  },
  {
    name: "Расход",
    value: "$186",
    detail: "$15,50 за заявку",
    tone: "gray",
    trend: [2, 3, 2, 5, 6, 7, 10],
  },
];

export const formats = [
  {
    name: "До / После",
    count: 12,
    visits: "42,8",
    time: "17,4 с",
    trend: [2, 4, 3, 6, 7, 6, 10],
    tone: "green",
    next: "Тест первого кадра",
  },
  {
    name: "Разбор",
    count: 8,
    visits: "31,2",
    time: "14,1 с",
    trend: [2, 3, 3, 6, 5, 7, 8],
    tone: "green",
    next: "Повторить тему",
  },
  {
    name: "Челлендж",
    count: 4,
    visits: "55,4",
    time: "15,8 с",
    trend: [2, 7, 4, 9, 6, 11, 8],
    tone: "amber",
    next: "Сравнить A/B",
  },
  {
    name: "Миф / Факт",
    count: 3,
    visits: "16,7",
    time: "10,2 с",
    trend: [8, 9, 7, 7, 6, 7, 5],
    tone: "gray",
    next: "Проверить начало",
  },
  {
    name: "Эксперимент",
    count: 1,
    visits: "8,3",
    time: "12,0 с",
    trend: [],
    tone: "gray",
    next: "Набрать данные",
  },
];

export function needsAttention(stage: Stage): stage is AttentionStage {
  return stage === "review" || stage === "audio" || stage === "hook";
}
