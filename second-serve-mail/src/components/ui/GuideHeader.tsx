import { resources } from "@/content";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/ui/PageHeader";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/jsonld";
import { pageMeta } from "@/lib/seo";

function guide(slug: string) {
  const g = resources.find((r) => r.slug === slug);
  if (!g) throw new Error(`Add "${slug}" to resources in src/content.ts`);
  return g;
}

/** Search title, description and share preview for a guide, from `resources` in content.ts. */
export function guideMeta(slug: string) {
  const g = guide(slug);
  return pageMeta({ title: g.title, description: g.description, path: `/resources/${slug}`, type: "article" });
}

export function GuideHeader({ slug, intro }: { slug: string; intro: string }) {
  const g = guide(slug);
  const updated = new Date(g.updated).toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  return (
    <>
      <JsonLd data={articleJsonLd(g)} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "" }, { name: "Resources", path: "/resources" }, { name: g.title, path: `/resources/${slug}` }])} />
      <PageHeader eyebrow={`Guide · Updated ${updated}`} title={g.title} intro={intro} />
    </>
  );
}
