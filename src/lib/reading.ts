export type FeatureKind = "today" | "latest" | "upcoming";

export interface DatedItem {
  id: string;
  date: string;
}

export function tampaToday(timeZone: string, now = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const value = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";
  return `${value("year")}-${value("month")}-${value("day")}`;
}

export function formatMasthead(timeZone: string, now = new Date()): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(now);
}

export function formatLongDate(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return iso;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

export function featureLabel(kind: FeatureKind): string {
  if (kind === "today") return "Today's reading";
  if (kind === "latest") return "Latest reading";
  return "Up next";
}

export function pickFeatured<T extends DatedItem>(
  items: readonly T[],
  today: string,
): { item: T; kind: FeatureKind } | null {
  if (items.length === 0) return null;
  const sorted = [...items].sort(
    (a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id),
  );
  const onToday = sorted.find((item) => item.date === today);
  if (onToday) return { item: onToday, kind: "today" };
  const past = sorted.filter((item) => item.date < today);
  if (past.length > 0) return { item: past[past.length - 1]!, kind: "latest" };
  return { item: sorted[0]!, kind: "upcoming" };
}

export function neighbors<T extends DatedItem>(
  items: readonly T[],
  id: string,
): { prev: T | null; next: T | null } {
  const sorted = [...items].sort(
    (a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id),
  );
  const index = sorted.findIndex((item) => item.id === id);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? sorted[index - 1]! : null,
    next: index < sorted.length - 1 ? sorted[index + 1]! : null,
  };
}

export function readingMinutes(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  if (words === 0) return 1;
  return Math.max(1, Math.round(words / 220));
}

export function toUtcNoon(iso: string): Date {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return new Date(iso);
  return new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 12));
}
