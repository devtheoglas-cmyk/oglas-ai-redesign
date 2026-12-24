import type { MetadataRoute } from "next";
import { services } from "@/content/site";
import { getPublishedPosts } from "@/sanity/lib/posts";
import australiaSitemap from "./au/sitemap";

const baseUrl = "https://www.oglas-ai.com";

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPublishedPosts();
  const staticRoutes = [
    "",
    "/industries",
    "/industries/forex-trading",
    "/industries/manpower-staffing",
    "/industries/manufacturing",
    "/industries/security-surveillance",
    "/industries/trading-distribution",
    "/industries/healthcare-clinics",
    "/industries/marketing-agencies",
    "/case-studies",
    "/insights",
    "/about",
    "/contact",
    "/build",
    "/privacy",
  ];

  const entries: MetadataRoute.Sitemap = [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
    })),
    ...services.map((service) => ({
      url: `${baseUrl}/${service.slug}`,
    })),
    ...posts.map((post) => {
      const lastModified = new Date(post.contentUpdatedAt || post.date);
      return {
        url: `${baseUrl}/insights/${post.slug}`,
        ...(Number.isNaN(lastModified.getTime()) ? {} : { lastModified }),
      };
    }),
    ...australiaSitemap(),
  ];

  return [...new Map(entries.map((entry) => [entry.url, entry])).values()];
}
