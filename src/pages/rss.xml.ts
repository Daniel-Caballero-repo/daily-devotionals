import rss from "@astrojs/rss";
import type { APIRoute } from "astro";
import { loadLibrary } from "../lib/library";
import { toUtcNoon } from "../lib/reading";
import { siteConfig } from "../site.config";

export const GET: APIRoute = async (context) => {
  const { posts } = await loadLibrary();
  const site = context.site ?? siteConfig.url;
  return rss({
    title: siteConfig.name,
    description: siteConfig.description,
    site,
    trailingSlash: true,
    customData: `<language>en-us</language><copyright>Copyright ${new Date().getFullYear()} ${siteConfig.author}</copyright>`,
    items: [...posts].reverse().map((post) => ({
      title: post.title,
      pubDate: toUtcNoon(post.date),
      description: `${post.passage} (${post.translation}). ${post.description}`,
      link: post.href,
      categories: post.themes,
    })),
  });
};
