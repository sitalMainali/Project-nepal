import type { Metadata } from "next";
import { site } from "@/content";

type PageMeta = {
  title: string;
  description: string;
  /** Path from the site root, e.g. "/book". Use "/" for the homepage. */
  path: string;
  type?: "website" | "article";
  /** Use the title as it is, without adding the brand name. */
  absoluteTitle?: boolean;
  /** Set false to keep a page out of search results. */
  index?: boolean;
};

/**
 * Title, description, canonical URL and share preview for one page.
 * Next.js replaces `openGraph` as a whole, so every page has to set all of it;
 * otherwise a shared link shows the homepage's title.
 */
export function pageMeta({ title, description, path, type = "website", absoluteTitle = false, index = true }: PageMeta): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: "en_AU",
      siteName: site.name,
      url: path,
      title,
      description,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.tagline }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
    ...(index ? {} : { robots: { index: false, follow: true } }),
  };
}
