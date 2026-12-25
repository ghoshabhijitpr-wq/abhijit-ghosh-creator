/** The site's public address, taken from the environment so no domain is ever hardcoded. */
export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "");
  if (explicit) return explicit;
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  if (vercel) return `https://${vercel}`;
  if (process.env.URL) return process.env.URL.replace(/\/+$/, ""); // Netlify
  return `http://localhost:${process.env.PORT || 3000}`;
}

/** Prefixes a file in /public when the site is served from a sub-address, as on GitHub Pages. */
export const asset = (path: string) => (path.startsWith("/") ? (process.env.NEXT_PUBLIC_BASE_PATH || "") + path : path);
