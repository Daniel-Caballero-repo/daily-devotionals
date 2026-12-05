import type { APIRoute } from "astro";
import { siteConfig } from "../site.config";

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? siteConfig.url;
  const sitemap = new URL("/sitemap-index.xml", origin).href;
  const body = `User-agent: *\nAllow: /\nSitemap: ${sitemap}\n`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
