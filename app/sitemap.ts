import type { MetadataRoute } from "next";
import { absoluteUrl, seoPages } from "./seo";
import { getSitemapPosts } from "./lib/wordpress";

// Rebuilt at most every 5 minutes, so newly published WordPress posts appear automatically.
export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();

  const pages: MetadataRoute.Sitemap = Object.values(seoPages).map((page) => ({
    url: absoluteUrl(page.path),
    lastModified,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));

  const posts: MetadataRoute.Sitemap = (await getSitemapPosts()).map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: post.modified,
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  return [...pages, ...posts];
}
