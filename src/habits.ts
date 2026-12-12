// 習慣データと、連続日数（streak）などの純粋な計算ロジック。

export type Habit = {
  id: string;
  name: string;
  /** チェックした日付の一覧（"YYYY-MM-DD"、ローカル時刻基準） */
  checkIns: string[];
  createdAt: string;
};

const STORAGE_KEY = "habit-tracker:v1";

/** Date を "YYYY-MM-DD"（ローカル時刻）に変換する */
export function toDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** "YYYY-MM-DD" を days 日だけずらす（DST の影響を避けるため日付の成分で計算） */
export function shiftDateKey(key: string, days: number): string {
  const [y, m, d] = key.split("-").map(Number);
  return toDateKey(new Date(y, m - 1, d + days));
}

/**
 * 連続日数を数える。今日チェック済みなら今日から、
 * まだなら昨日から遡って、連続しているチェックの数を返す。
 */
export function computeStreak(checkIns: readonly string[], today: string): number {
  const days = new Set(checkIns);
  let cursor = days.has(today) ? today : shiftDateKey(today, -1);
  let streak = 0;
  while (days.has(cursor)) {
    streak += 1;
    cursor = shiftDateKey(cursor, -1);
  }
  return streak;
}

/** 指定日のチェックを付け外しした新しい配列を返す */
export function toggleCheckIn(checkIns: readonly string[], day: string): string[] {
  return checkIns.includes(day)
    ? checkIns.filter((d) => d !== day)
    : [...checkIns, day];
}

export function createHabit(name: string): Habit {
  return {
    id: newId(),
    name,
    checkIns: [],
    createdAt: new Date().toISOString(),
  };
}

function newId(): string {
  // crypto.randomUUID は secure context（localhost や https）でのみ使えるため fallback を用意
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}

function isHabit(value: unknown): value is Habit {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.id === "string" &&
    typeof v.name === "string" &&
    typeof v.createdAt === "string" &&
    Array.isArray(v.checkIns) &&
    v.checkIns.every((d) => typeof d === "string")
  );
}

export function loadHabits(): Habit[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isHabit) : [];
  } catch {
    // 壊れたデータは無視して空から始める
    return [];
  }
}

export function saveHabits(habits: Habit[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
}
