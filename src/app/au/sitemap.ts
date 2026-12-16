import type { MetadataRoute } from "next";
import { auCanonical, auRouteKeys } from "./au-content";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/au", ...auRouteKeys.map((slug) => `/au/${slug}`)].map((path) => ({
    url: auCanonical(path),
  }));
}
