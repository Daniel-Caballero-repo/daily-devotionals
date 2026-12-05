import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const isoDate = z.preprocess((value) => {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  return value;
}, z.string().regex(/^\d{4}-\d{2}-\d{2}$/));

const devotionals = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx}",
    base: "./src/content/devotionals",
  }),
  schema: z.object({
    title: z.string().min(1),
    date: isoDate,
    passage: z.string().min(1),
    book: z.string().min(1),
    series: z.string().min(1),
    translation: z.string().min(1),
    themes: z.array(z.string().min(1)).min(1),
    description: z.string().min(1),
    scripture: z
      .array(
        z.object({
          verse: z.string().min(1),
          text: z.string().min(1),
        }),
      )
      .min(1),
    forToday: z.array(z.string().min(1)).min(1),
    prayer: z.string().min(1),
    /** Shows a visible Sample label. Omit or set false for your own posts. */
    sample: z.boolean().default(false),
    /** Hidden from the site, the feed, and the sitemap. */
    draft: z.boolean().default(false),
  }),
});

const series = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx}",
    base: "./src/content/series",
  }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    startLabel: z.string().min(1),
    book: z.string().min(1),
    order: z.number().int(),
  }),
});

export const collections = { devotionals, series };
