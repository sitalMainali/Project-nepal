import { guarantee, pricing } from "@/content";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CheckIcon } from "@/components/ui/Icons";
import { CtaLink } from "@/components/ui/CtaLink";
import { RiskReversal } from "@/components/ui/RiskReversal";
import { GuaranteeBadge } from "@/components/ui/GuaranteeBadge";
import { T } from "@/components/ui/T";

export function Offer() {
  return (
    <Section id="pricing" labelledBy="pricing-title" tone="surface">
      <SectionHeading id="pricing-title" eyebrow="Pricing" title={pricing.heading} intro={pricing.intro} />
      <GuaranteeBadge className="-mt-4 mb-8" />
      <ul className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {pricing.plans.map((plan) => (
          <li
            key={plan.name}
            data-fade
            className={`flex flex-col rounded-card p-6 sm:p-8 ${plan.popular ? "bg-accent text-cream" : "bg-white ring-1 ring-line"}`}
          >
            <h3 className="font-serif text-3xl">{plan.name}</h3>
            <p className="mt-4">
              <span className="block font-serif text-5xl" data-testid="price">{plan.price}</span>
              <span className={plan.popular ? "text-cream/85" : "text-muted"}>{pricing.priceUnit}</span>
            </p>
            <ul className="mb-8 mt-6 space-y-3">
              {plan.includes.map((item) => (
                <li key={item} className="flex gap-2">
                  <CheckIcon className={`mt-0.5 h-5 w-5 flex-none ${plan.popular ? "text-highlight" : "text-[#2F6B45]"}`} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <CtaLink
              href="/#contact"
              className={`mt-auto w-full ${plan.popular ? "!bg-highlight !text-ink hover:!bg-highlight-light" : ""}`}
              event="cta_click"
              eventProps={{ location: `pricing-${plan.name.toLowerCase()}` }}
            >
              Ask about {plan.name}
            </CtaLink>
          </li>
        ))}
      </ul>
      <div className="mt-6 space-y-1 text-[15px] text-muted">
        <p>{pricing.setup}. {pricing.softwareCosts}. {pricing.gst}.</p>
        <p><T>{pricing.multiVenue}</T></p>
      </div>

      <aside className="mt-8 rounded-card bg-ink p-6 text-cream sm:p-8" data-fade aria-labelledby="promise-title">
        <h3 id="promise-title" className="font-serif text-3xl">{guarantee.heading}</h3>
        <ul className="mt-4 grid grid-cols-1 gap-x-10 gap-y-3 md:grid-cols-2">
          {guarantee.points.map((p) => (
            <li key={p} className="flex gap-2">
              <CheckIcon className="mt-0.5 h-5 w-5 flex-none text-highlight" />
              <span><T>{p}</T></span>
            </li>
          ))}
        </ul>
        <p className="mt-5 border-t border-cream/15 pt-4 text-sm text-cream/85">{guarantee.note}</p>
      </aside>
      <RiskReversal className="mt-6" />
    </Section>
  );
}
