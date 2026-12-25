import { faqs, pricing, resources, servicePage, services, site } from "@/content";

const clean = (s: string) => (/\[[^\]]+\]/.test(s) ? undefined : s);

const businessId = `${site.url}/#business`;

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    alternateName: site.shortName,
    url: site.url,
    inLanguage: "en-AU",
    publisher: { "@id": businessId },
  };
}

export function breadcrumbJsonLd(crumbs: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${site.url}${c.path}` })),
  };
}

export function articleJsonLd(guide: (typeof resources)[number]) {
  const url = `${site.url}/resources/${guide.slug}`;
  const publisher = { "@type": "Organization", "@id": businessId, name: site.name, url: site.url };
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    url,
    mainEntityOfPage: url,
    image: `${site.url}/opengraph-image`,
    datePublished: guide.published,
    dateModified: guide.updated,
    inLanguage: "en-AU",
    author: publisher,
    publisher,
  };
}

export function localBusinessJsonLd() {
  const profiles = site.social.map((s) => s.href).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": businessId,
    name: site.name,
    alternateName: site.shortName,
    description: site.description,
    url: site.url,
    email: clean(site.email),
    telephone: clean(site.phone)?.replace(/\s/g, "").replace(/^0/, "+61"),
    priceRange: `${pricing.price} ${pricing.priceUnit}`,
    image: `${site.url}/opengraph-image`,
    logo: `${site.url}/brand/second-serve-logo.png`,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.locality,
      addressRegion: site.regionCode,
      addressCountry: site.country,
    },
    areaServed: [
      { "@type": "City", name: "Brisbane" },
      { "@type": "State", name: "Queensland" },
    ],
    ...(profiles.length > 0 && { sameAs: profiles }),
    knowsAbout: site.keywords,
  };
}

export function serviceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Email and SMS retention marketing for restaurants and bars",
    serviceType: "Email marketing and SMS marketing",
    url: `${site.url}${servicePage.path}`,
    provider: { "@type": "ProfessionalService", "@id": businessId, name: site.name, url: site.url },
    areaServed: { "@type": "City", name: "Brisbane" },
    audience: { "@type": "BusinessAudience", audienceType: "Restaurants, bars and hospitality venues" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Retention services",
      itemListElement: services.items.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.body },
      })),
    },
    offers: [
      {
        "@type": "Offer",
        name: pricing.name,
        price: pricing.price.replace(/[^0-9.]/g, ""),
        priceCurrency: "AUD",
        description: `${pricing.priceUnit}, excluding any GST.`,
      },
    ],
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

