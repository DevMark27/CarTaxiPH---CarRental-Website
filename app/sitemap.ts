import type { MetadataRoute } from "next";
import { seoLandingList } from "@/lib/seo-pages";
import { vehicles } from "@/lib/vehicles";

const CANONICAL_BASE_URL = "https://www.cartaxiph.com";
const LAST_CONTENT_UPDATE = new Date("2026-12-07T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${CANONICAL_BASE_URL}/`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${CANONICAL_BASE_URL}/reviews`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  const seoRoutes: MetadataRoute.Sitemap = seoLandingList.map((page) => ({
    url: `${CANONICAL_BASE_URL}/${page.slug}`,
    lastModified: LAST_CONTENT_UPDATE,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const vehicleRoutes: MetadataRoute.Sitemap = vehicles.map((v) => ({
    url: `${CANONICAL_BASE_URL}/fleet/${v.slug}`,
    lastModified: LAST_CONTENT_UPDATE,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...seoRoutes, ...vehicleRoutes];
}
