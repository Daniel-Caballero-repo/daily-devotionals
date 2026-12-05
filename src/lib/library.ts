import fs from "node:fs";
import { getCollection, type CollectionEntry } from "astro:content";
import { translationName } from "../site.config";
import { withBase } from "./paths";
import { formatLongDate, readingMinutes } from "./reading";

export interface ScriptureVerse {
  verse: string;
  text: string;
}

export interface PostView {
  id: string;
  title: string;
  date: string;
  dateLabel: string;
  passage: string;
  book: string;
  series: string;
  seriesTitle: string;
  seriesHref: string | null;
  translation: string;
  translationLabel: string;
  themes: string[];
  description: string;
  scripture: ScriptureVerse[];
  scriptureText: string;
  forToday: string[];
  prayer: string;
  sample: boolean;
  minutes: number;
  href: string;
  search: string;
  entry: CollectionEntry<"devotionals">;
}

export interface SeriesView {
  id: string;
  title: string;
  description: string;
  startLabel: string;
  book: string;
  order: number;
  href: string;
  entry: CollectionEntry<"series">;
  posts: PostView[];
}

function plainText(markdown: string): string {
  return markdown
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#>*_\[\]()`]/g, " ");
}

function entryBody(entry: { body?: string; filePath?: string }): string {
  if (typeof entry.body === "string" && entry.body.trim()) return entry.body;
  if (!entry.filePath) return "";
  const text = fs.readFileSync(entry.filePath, "utf8");
  const match = text.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n([\s\S]*)$/);
  return match?.[1] ?? "";
}

export async function loadLibrary(): Promise<{ posts: PostView[]; series: SeriesView[] }> {
  const [devotionalEntries, seriesEntries] = await Promise.all([
    getCollection("devotionals"),
    getCollection("series"),
  ]);

  const seriesTitle = new Map(seriesEntries.map((entry) => [entry.id, entry.data.title]));

  const posts = devotionalEntries
    .filter((entry) => entry.data.draft !== true)
    .map((entry): PostView => {
      const scriptureText = entry.data.scripture.map((verse) => verse.text).join(" ");
      const body = plainText(entryBody(entry));
      const minutes = readingMinutes(
        [body, scriptureText, entry.data.forToday.join(" "), entry.data.prayer].join("\n"),
      );
      const knownSeries = seriesTitle.has(entry.data.series);
      const label = translationName(entry.data.translation);
      const dateLabel = formatLongDate(entry.data.date);
      const themes = entry.data.themes;
      return {
        id: entry.id,
        title: entry.data.title,
        date: entry.data.date,
        dateLabel,
        passage: entry.data.passage,
        book: entry.data.book,
        series: entry.data.series,
        seriesTitle: seriesTitle.get(entry.data.series) ?? entry.data.series,
        seriesHref: knownSeries ? withBase(`/series/${entry.data.series}/`) : null,
        translation: entry.data.translation,
        translationLabel: label,
        themes,
        description: entry.data.description,
        scripture: entry.data.scripture,
        scriptureText,
        forToday: entry.data.forToday,
        prayer: entry.data.prayer,
        sample: entry.data.sample === true,
        minutes,
        href: withBase(`/devotionals/${entry.id}/`),
        search: [
          entry.data.title,
          entry.data.passage,
          entry.data.book,
          seriesTitle.get(entry.data.series) ?? entry.data.series,
          entry.data.translation,
          label,
          entry.data.description,
          dateLabel,
          ...themes,
        ]
          .join(" ")
          .toLowerCase(),
        entry,
      };
    })
    .sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id));

  const series = seriesEntries
    .map((entry): SeriesView => ({
      id: entry.id,
      title: entry.data.title,
      description: entry.data.description,
      startLabel: entry.data.startLabel,
      book: entry.data.book,
      order: entry.data.order,
      href: withBase(`/series/${entry.id}/`),
      entry,
      posts: posts.filter((post) => post.series === entry.id),
    }))
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));

  return { posts, series };
}

export function postsWithoutSeries(posts: PostView[], series: SeriesView[]): PostView[] {
  const ids = new Set(series.map((item) => item.id));
  return posts.filter((post) => !ids.has(post.series));
}
