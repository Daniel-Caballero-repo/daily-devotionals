import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import { siteConfig } from "./src/site.config";

export default defineConfig({
  site: process.env.SITE_URL?.trim().replace(/\/$/, "") || siteConfig.url,
  output: "static",
  trailingSlash: "always",
  integrations: [mdx(), sitemap()],
});
