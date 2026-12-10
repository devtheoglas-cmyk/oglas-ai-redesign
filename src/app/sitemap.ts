import type { MetadataRoute } from "next";
import { services } from "@/content/site";
import { getPublishedPosts } from "@/sanity/lib/posts";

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
    "/case-studies",
    "/insights",
    "/about",
    "/contact",
    "/build",
    "/privacy",
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
    })),
    ...services.map((service) => ({
      url: `${baseUrl}/${service.slug}`,
    })),
    ...posts.map((post) => ({
      url: `${baseUrl}/insights/${post.slug}`,
      lastModified: new Date(post.contentUpdatedAt || post.date),
    })),
  ];
}
