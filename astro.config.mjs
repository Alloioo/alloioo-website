import { defineConfig } from "astro/config";

// The site's main address, used for search engines, the sitemap and link previews.
// Change it here when Alloioo gets its own domain.
const site = process.env.SITE_URL ?? "https://alloioo.vercel.app";

export default defineConfig({
  site,
  // Keep styles and scripts in their own files, so the strict security policy in vercel.json works.
  build: { inlineStylesheets: "never" },
  vite: { build: { assetsInlineLimit: 0 } },
});
