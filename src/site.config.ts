/**
 * Site name, voice, and publication details.
 * Rename the site here. Set SITE_URL in the environment (no trailing slash)
 * before you deploy so canonical links, the sitemap, and the RSS feed
 * use the real domain.
 */

function configuredUrl(): string {
  const raw = typeof process !== "undefined" ? process.env.SITE_URL : undefined;
  const trimmed = raw?.trim().replace(/\/$/, "");
  return trimmed || "https://versebyverse.example";
}

export const siteConfig = {
  name: "Verse by Verse with Daniel",
  mission:
    "A verse-by-verse walk through Scripture for ordinary days: the passage in its context, the words as they were meant, and a way to live them.",
  description:
    "Daily verse-by-verse Bible devotionals by Daniel Caballero, a Christian dad in the Tampa Bay area. Each reading gives the passage, its context, and a prayer.",
  author: "Daniel Caballero",
  region: "Tampa Bay",
  url: configuredUrl(),
  locale: "en_US",
  timezone: "America/New_York",
};

export const translations = {
  BSB: {
    name: "Berean Standard Bible",
    notice:
      "Scripture quotations marked BSB are from the Holy Bible, Berean Standard Bible, produced in cooperation with Bible Hub, Discovery Bible, unfoldingWord, Bible Aquifer, OpenBible.com, and the Berean Bible Translation Committee. The Berean Standard Bible has been dedicated to the public domain.",
  },
} as const;

export type TranslationCode = keyof typeof translations;

export function translationName(code: string): string {
  if (code in translations) return translations[code as TranslationCode].name;
  return code;
}

export function translationNotice(code: string): string | undefined {
  if (code in translations) return translations[code as TranslationCode].notice;
  return undefined;
}
