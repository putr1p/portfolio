import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { SITE } from "@/data/site";
import { formatIsoDate } from "@/lib/format";

interface SitemapEntry {
  loc: string;
  lastmod?: string;
}

export const GET: APIRoute = async () => {
  const staticPaths = [
    "/",
    "/about/",
    "/experiences/",
    "/projects/",
    "/blog/",
    "/contact/",
  ];

  const entries: SitemapEntry[] = staticPaths.map((path) => ({
    loc: new URL(path, SITE.url).toString(),
  }));

  const experiences = await getCollection("experiences");
  for (const exp of experiences) {
    entries.push({
      loc: new URL(`/experiences/${exp.id}/`, SITE.url).toString(),
      lastmod: formatIsoDate(exp.data.date),
    });
  }

  const projects = await getCollection("projects");
  for (const proj of projects) {
    entries.push({
      loc: new URL(`/projects/${proj.id}/`, SITE.url).toString(),
      lastmod: formatIsoDate(proj.data.date),
    });
  }

  const posts = await getCollection(
    "blog",
    ({ data }) => !data.draft && !data.externalUrl
  );
  for (const post of posts) {
    entries.push({
      loc: new URL(`/blog/${post.id}/`, SITE.url).toString(),
      lastmod: formatIsoDate(post.data.date),
    });
  }

  const body = `<?xml version="1.0" encoding="utf-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (item) => `  <url>
    <loc>${item.loc}</loc>${
      item.lastmod ? `\n    <lastmod>${item.lastmod}</lastmod>` : ""
    }
  </url>`
  )
  .join("\n")}
</urlset>
`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
