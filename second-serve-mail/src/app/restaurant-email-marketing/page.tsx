import Link from "next/link";
import { cta, grandSlam, integrations, pricing, servicePage, services } from "@/content";
import { JsonLd } from "@/components/JsonLd";
import { CtaLink } from "@/components/ui/CtaLink";
import { PageHeader, Prose } from "@/components/ui/PageHeader";
import { RiskReversal } from "@/components/ui/RiskReversal";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/jsonld";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: servicePage.title, description: servicePage.description, path: servicePage.path });

export default function RestaurantEmailMarketingPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd()} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "" }, { name: servicePage.title, path: servicePage.path }])} />
      <PageHeader eyebrow="What we do" title={servicePage.title} intro={servicePage.intro} />
      <Prose>
        <h2>What it is</h2>
        <p>
          Most venues already hold thousands of guest contacts in their booking system, Wi-Fi login or POS. Restaurant email and SMS
          marketing uses that list to bring people back: some messages send themselves when a guest does something, and others go out
          when you have news. Ads find new diners. This is for the ones who already know your food.
        </p>

        <h2>What goes out, and when</h2>
        <ul>
          {services.items.map((s) => (
            <li key={s.title}>
              <strong>{s.title}.</strong> {s.fires}. {s.body}
            </li>
          ))}
        </ul>

        <h2>What it costs</h2>
        <p>
          {pricing.summary}. {pricing.softwareCosts}. {pricing.gst}. The package includes:
        </p>
        <ul>
          {pricing.value.map((v) => (
            <li key={v.service}>
              <strong>{v.service}.</strong> {v.detail}.
            </li>
          ))}
        </ul>
        <p>
          {pricing.commitment}. {pricing.capacity}
        </p>

        <h2>What 3x looks like in covers</h2>
        <p>{grandSlam.body}</p>
        <p>
          Here&apos;s the arithmetic. If you&apos;ve paid three months of fees by day 90, that&apos;s $5,400, so the target is $16,200 in
          traced bookings. At $100 a head that&apos;s 162 diners, or about 13 a week. Your own spend per head changes the number, and this
          is an example rather than a forecast. The <Link href="/#calculator">calculator</Link> lets you try yours.
        </p>
        <ul>
          {grandSlam.conditions.map((c) => (
            <li key={c}>{c}.</li>
          ))}
        </ul>

        <h2>Who it suits</h2>
        <p>
          Independent restaurants, bars and small groups in Brisbane and South East Queensland that already have a guest list and take
          bookings. If you mostly serve walk-ins and don&apos;t collect contact details, start by collecting them. There&apos;s
          little to send until you do.
        </p>

        <h2>Tools and consent</h2>
        <p>
          We work in the tools you already have where we can, including {new Intl.ListFormat("en-AU").format(integrations.tools)}. The list
          and the accounts stay yours. Every message needs the guest&apos;s consent, your venue&apos;s name and a working unsubscribe, which
          we cover in <Link href="/resources/sms-consent-basics">SMS consent basics</Link>.
        </p>
      </Prose>
      <div className="mx-auto -mt-6 max-w-3xl px-4 pb-16 sm:px-6">
        <CtaLink href="/#contact" event="cta_click" eventProps={{ location: "service_page" }}>
          {cta.primary}
        </CtaLink>
        <RiskReversal className="mt-4" />
      </div>
    </>
  );
}
