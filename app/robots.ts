import type { MetadataRoute } from "next";

function getBaseUrl() {
  const siteUrl = process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL;
  if (siteUrl && !siteUrl.includes(".vercel.app")) {
    return siteUrl.replace(/\/$/, "");
  }
  return "https://www.cartaxiph.com";
}

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getBaseUrl();
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
