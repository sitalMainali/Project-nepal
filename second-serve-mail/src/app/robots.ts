import type { MetadataRoute } from "next";
import { site } from "@/content";

export default function robots(): MetadataRoute.Robots {
  // "*" covers search engines and AI assistants alike (Googlebot, Bingbot,
  // OAI-SearchBot, Claude-SearchBot, PerplexityBot). A bot given its own rule
  // ignores this one, so only add one to treat that bot differently.
  // /thank-you isn't blocked here: crawlers must read it to see its noindex.
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: "/api/" }],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
