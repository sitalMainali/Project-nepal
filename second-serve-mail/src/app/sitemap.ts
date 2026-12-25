import type { MetadataRoute } from "next";
import { legal, resources, servicePage, site } from "@/content";
import { hasSocialProof } from "@/components/sections/Testimonials";

const legalDate = new Date(`${legal.lastUpdated} UTC`);

/**
 * `lastModified` is only given where we know the real date. Stamping every page
 * with the build time teaches search engines to ignore it.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url },
    { url: `${site.url}${servicePage.path}`, lastModified: servicePage.updated },
    { url: `${site.url}/book` },
    ...(hasSocialProof ? [{ url: `${site.url}/reviews` }] : []),
    { url: `${site.url}/resources` },
    ...resources.map((r) => ({ url: `${site.url}/resources/${r.slug}`, lastModified: r.updated })),
    { url: `${site.url}/spam-act-compliance`, lastModified: legalDate },
    { url: `${site.url}/privacy`, lastModified: legalDate },
    { url: `${site.url}/terms`, lastModified: legalDate },
  ];
}
