import { faqs, pricing, services, site } from "@/content";

const clean = (s: string) => (/\[[^\]]+\]/.test(s) ? undefined : s);

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${site.url}/#business`,
    name: site.name,
    alternateName: site.shortName,
    description: site.description,
    url: site.url,
    email: clean(site.email),
    telephone: clean(site.phone),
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
    sameAs: site.social.map((s) => s.href).filter(Boolean),
    knowsAbout: site.keywords,
  };
}

export function serviceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Email and SMS retention marketing for restaurants and bars",
    serviceType: "Email marketing and SMS marketing",
    provider: { "@id": `${site.url}/#business` },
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
    offers: pricing.plans.map((p) => ({
      "@type": "Offer",
      name: p.name,
      price: p.price.replace(/[^0-9.]/g, ""),
      priceCurrency: "AUD",
      description: `${pricing.priceUnit}, excluding any GST. ${pricing.setup}.`,
    })),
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

