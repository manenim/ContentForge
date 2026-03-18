import type { MetadataRoute } from "next";
import { getAllPageSlugs, getAllPostSlugs } from "@/lib/content";
import { publicEnv } from "@/lib/env.public";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [pages, postSlugs] = await Promise.all([getAllPageSlugs(), getAllPostSlugs()]);

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: publicEnv.siteUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${publicEnv.siteUrl}/blog`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  const pageRoutes = pages
    .filter((slug) => slug !== "home")
    .map((slug) => ({
      url: `${publicEnv.siteUrl}/${slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }));

  const blogRoutes = postSlugs.map((slug) => ({
    url: `${publicEnv.siteUrl}/blog/${slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...pageRoutes, ...blogRoutes];
}
