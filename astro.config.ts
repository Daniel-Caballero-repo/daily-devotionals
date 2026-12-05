import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import { pagesBase, pagesOrigin } from "./src/site.config";

export default defineConfig({
  site: pagesOrigin,
  base: pagesBase,
  output: "static",
  trailingSlash: "always",
  integrations: [mdx(), sitemap()],
});
