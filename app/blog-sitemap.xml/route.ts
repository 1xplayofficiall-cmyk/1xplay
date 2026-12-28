import { absoluteUrl } from "../seo";
import { getSitemapPosts } from "../lib/wordpress";

// Dedicated sitemap for blog posts, served at /blog-sitemap.xml.
// Rebuilt at most every 5 minutes so newly published posts appear automatically.
export const revalidate = 300;

function xmlEscape(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const posts = await getSitemapPosts();

  const urls = posts
    .map((post) => {
      const loc = xmlEscape(absoluteUrl(`/blog/${post.slug}`));
      const lastmod = post.modified.toISOString();
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.6</priority>\n  </url>`;
    })
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
