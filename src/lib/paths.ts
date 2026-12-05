import { siteConfig } from "../site.config";

/** Site-root path with the Pages base prefix, for href attributes. */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || "/";
  if (path === "" || path === "/") return base;
  const suffix = path.startsWith("/") ? path.slice(1) : path;
  return `${base}${suffix}`;
}

/**
 * Absolute public URL. `path` is relative to the site root (`/about/`),
 * without the GitHub Pages base. `siteConfig.url` already includes that base.
 */
export function absoluteUrl(path = "/"): string {
  const root = siteConfig.url.replace(/\/$/, "");
  if (path === "" || path === "/") return `${root}/`;
  const suffix = path.startsWith("/") ? path : `/${path}`;
  return `${root}${suffix}`;
}

/** Absolute URL for an href that may already include the Pages base. */
export function toAbsolute(href: string): string {
  const base = import.meta.env.BASE_URL || "/";
  let path = href;
  if (base !== "/" && path.startsWith(base)) {
    path = path.slice(base.length - 1);
  }
  if (!path.startsWith("/")) path = `/${path}`;
  return absoluteUrl(path);
}
