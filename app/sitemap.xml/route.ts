import { SERVICES } from "@/lib/services";
import { NICHES } from "@/lib/niches";
import { getAllPosts } from "@/lib/blog";

// Рендерится один раз при `next build` в out/sitemap.xml.
export const dynamic = "force-static";

export function GET() {
  const baseUrl = "https://traffic63.ru";
  const today = new Date().toISOString().slice(0, 10);

  // Все адреса — со слэшем на конце: так их отдаёт бакет (trailingSlash: true).
  const staticUrls = [
    { path: "/", priority: "1.0", changefreq: "weekly" },
    { path: "/services/", priority: "0.9", changefreq: "monthly" },
    ...SERVICES.map((s) => ({ path: `/services/${s.slug}/`, priority: "0.9", changefreq: "monthly" })),
    ...NICHES.map((n) => ({ path: `/for/${n.slug}/`, priority: "0.8", changefreq: "monthly" })),
    { path: "/prices/", priority: "0.8", changefreq: "monthly" },
    { path: "/works/", priority: "0.7", changefreq: "monthly" },
    { path: "/about/", priority: "0.6", changefreq: "monthly" },
    { path: "/contacts/", priority: "0.7", changefreq: "monthly" },
    { path: "/blog/", priority: "0.7", changefreq: "weekly" },
    { path: "/rkn/", priority: "0.4", changefreq: "monthly" },
    { path: "/privacy/", priority: "0.2", changefreq: "yearly" },
    { path: "/terms/", priority: "0.2", changefreq: "yearly" },
  ].map((u) => ({ ...u, lastmod: today }));

  const blogUrls = getAllPosts().map((post) => ({
    path: `/blog/${post.slug}/`,
    lastmod: post.date,
    priority: "0.7",
    changefreq: "monthly",
  }));

  const urlEntries = [...staticUrls, ...blogUrls]
    .map(
      ({ path, lastmod, changefreq, priority }) => `
  <url>
    <loc>${baseUrl}${path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`,
    )
    .join("");

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>`;

  return new Response(sitemap, {
    headers: { "Content-Type": "application/xml" },
  });
}
