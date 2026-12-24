import type { APIRoute } from "astro";
import { pages } from "../data/site";

// Lists every page, so search engines can find them all.
export const GET: APIRoute = ({ site }) => {
  const urls = [...pages.map((p) => p.href), "/contact/"].map((href) => `  <url><loc>${new URL(href, site)}</loc></url>`);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml" } });
};
