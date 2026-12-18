import type { APIRoute } from "astro";

// Public pages: every .astro page except the 404 page. Section anchors
// (#about, #research, …) are parts of the home page, not separate pages.
const pages = Object.keys(import.meta.glob("./**/*.astro"))
  .filter((file) => !file.endsWith("/404.astro"))
  .map((file) =>
    file
      .replace(/^\.\//, "/")
      .replace(/\.astro$/, "")
      .replace(/(^|\/)index$/, "$1"),
  );

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL("https://timileyinoyedeji.com");
  const urls = pages
    .map((path) => `  <url><loc>${new URL(path, base).href}</loc></url>`)
    .join("\n");
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
