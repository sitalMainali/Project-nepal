import { faqs, grandSlam, pricing, resources, servicePage, services, site } from "@/content";

export const dynamic = "force-static";

/** A plain-text summary for AI assistants (llmstxt.org), built from content.ts so it can't drift from the site. */
export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${servicePage.intro}`,
    "",
    `- Based in: ${site.locality}, ${site.region}, Australia`,
    `- Price: ${pricing.summary}. ${pricing.softwareCosts}. ${pricing.gst}.`,
    `- Commitment: ${pricing.commitment}.`,
    `- Guarantee: ${grandSlam.body}`,
    ...grandSlam.conditions.map((c) => `  - ${c}`),
    `- Availability: ${pricing.capacity}`,
    `- Contact: ${site.email}, ${site.phone}`,
    "",
    "## Pages",
    "",
    `- [What we do and what it costs](${site.url}${servicePage.path}): ${servicePage.description}`,
    `- [Book a free guest-list audit](${site.url}/book): A free 20-minute call.`,
    `- [Spam Act and consent policy](${site.url}/spam-act-compliance): How consent, identification and unsubscribes are handled.`,
    "",
    "## Guides",
    "",
    ...resources.map((r) => `- [${r.title}](${site.url}/resources/${r.slug}): ${r.description}`),
    "",
    "## What's included",
    "",
    ...services.items.map((s) => `- ${s.title}: ${s.body}`),
    "",
    "## Common questions",
    "",
    ...faqs.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
