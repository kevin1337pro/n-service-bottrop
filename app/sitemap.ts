import type { MetadataRoute } from "next";
import { servicePages } from "./leistungen/service-data";
import { siteUrl } from "./site-info";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/` },
    ...servicePages.map(({ slug }) => ({ url: `${siteUrl}/leistungen/${slug}` })),
  ];
}
