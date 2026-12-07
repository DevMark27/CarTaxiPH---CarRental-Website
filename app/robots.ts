import type { MetadataRoute } from "next";

const CANONICAL_BASE_URL = "https://www.cartaxiph.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api/"],
      },
    ],
    sitemap: `${CANONICAL_BASE_URL}/sitemap.xml`,
  };
}
