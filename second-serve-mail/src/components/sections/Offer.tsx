import { guarantee, pricing } from "@/content";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CheckIcon } from "@/components/ui/Icons";
import { CtaLink } from "@/components/ui/CtaLink";
import { RiskReversal } from "@/components/ui/RiskReversal";
import { T } from "@/components/ui/T";

export function Offer() {
  return (
    <Section id="pricing" labelledBy="pricing-title" tone="surface">
      <SectionHeading id="pricing-title" eyebrow="Pricing" title={pricing.heading} intro={pricing.intro} />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div className="flex flex-col rounded-card bg-accent p-7 text-cream sm:p-10" data-fade>
          <h3 className="font-sans text-xl font-semibold text-highlight">{pricing.name}</h3>
          <p className="mt-4 flex items-baseline gap-3 text-highlight">
            <s className="section-title !text-[clamp(2.6rem,5vw,3.6rem)] !leading-none decoration-[3px]">
              {pricing.separately}
            </s>
            <span className="text-[15px] font-medium text-cream/85">{pricing.separatelyLabel.toLowerCase()}</span>
          </p>
          <p className="mt-3">
            <span className="section-title block !text-[clamp(4.5rem,9vw,7rem)] !leading-[0.9]" data-testid="price">
              {pricing.price}
            </span>
            <span className="mt-2 block text-cream/85">{pricing.priceUnit}</span>
          </p>
          <p className="mt-8 max-w-sm leading-relaxed text-cream/90">{pricing.capacity}</p>
          <CtaLink
            href="/#contact"
            className="mt-8 w-full !bg-highlight !text-ink hover:!bg-cream lg:mt-auto"
            event="cta_click"
            eventProps={{ location: "pricing-core" }}
          >
            {pricing.ctaLabel}
          </CtaLink>
        </div>

        <div className="rounded-card bg-white p-7 ring-1 ring-line sm:p-10" data-fade>
          <h3 className="font-sans text-xl font-semibold text-ink">What&apos;s in it</h3>
          <ul className="mt-5 divide-y divide-line">
            {pricing.value.map((v) => (
              <li key={v.service} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 py-3.5">
                <div>
                  <p className="font-semibold text-ink">{v.service}</p>
                  <p className="text-[15px] leading-snug text-muted">{v.detail}</p>
                </div>
                <p className="tabular-nums text-muted">{v.price}</p>
              </li>
            ))}
          </ul>
          <div className="mt-2 border-t-2 border-ink pt-4">
            <p className="flex justify-between gap-6 text-muted">
              <span>{pricing.separatelyLabel}</span>
              <span className="tabular-nums">{pricing.separately} a month</span>
            </p>
            <p className="mt-2 flex justify-between gap-6 text-lg font-semibold text-ink">
              <span>With {pricing.name}</span>
              <span className="tabular-nums text-accent">{pricing.price} a month</span>
            </p>
          </div>
        </div>
      </div>
      <p className="mt-5 text-[15px] text-muted">{pricing.softwareCosts}. {pricing.gst}.</p>

      <aside className="mt-10 rounded-card bg-ink p-6 text-cream sm:p-8" data-fade aria-labelledby="promise-title">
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
