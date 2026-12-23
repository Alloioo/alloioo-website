import { defineConfig } from "astro/config";

// The public address, used for search engines and link previews.
// Vercel fills this in by itself. Anywhere else, set SITE_URL when building.
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = process.env.SITE_URL ?? (vercelHost ? `https://${vercelHost}` : undefined);

export default defineConfig({
  site,
  // Keep styles and scripts in their own files, so the strict security policy in vercel.json works.
  build: { inlineStylesheets: "never" },
  vite: { build: { assetsInlineLimit: 0 } },
});
