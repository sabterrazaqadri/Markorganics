import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/commerce";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Bulk scrapers and SEO crawlers that bring no shoppers but walk every
      // page, and each page they miss in the cache wakes the database. Search
      // engines and the AI assistants that shoppers use (ChatGPT, Claude,
      // Perplexity) stay allowed: being found there is the point.
      {
        userAgent: ["Bytespider", "CCBot", "AhrefsBot", "SemrushBot", "MJ12bot", "DotBot", "PetalBot", "DataForSeoBot"],
        disallow: "/",
      },
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api/", "/cart", "/checkout", "/order/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
