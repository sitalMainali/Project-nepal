import { Fragment } from "react";
import { cta, hero } from "@/content";
import { CtaLink } from "@/components/ui/CtaLink";
import { RiskReversal } from "@/components/ui/RiskReversal";
import { TicketRail } from "@/components/motion/TicketRail";

export function Hero() {
  const words = hero.headline.split(" ");
  return (
    <section aria-labelledby="hero-title" className="hero relative overflow-hidden bg-cream">
      <div className="relative mx-auto max-w-content px-4 pt-10 sm:px-6 md:pt-16">
        <p className="intro text-[15px] font-medium text-accent-dark" style={{ ["--i" as string]: 0 }}>
          {hero.eyebrow}
        </p>
        <div className="mt-4 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end lg:gap-14">
          <h1 id="hero-title" aria-label={hero.headline} className="hero-title font-serif text-ink">
            {words.map((w, i) => (
              <Fragment key={i}>
                <span aria-hidden="true" className="word">
                  <span style={{ ["--i" as string]: i + 1 }}>{w}</span>
                </span>{" "}
              </Fragment>
            ))}
          </h1>
          <div className="lg:pb-3">
            <p id="hero-subhead" className="intro max-w-[34rem] text-lg leading-relaxed text-muted" style={{ ["--i" as string]: 6 }}>
              {hero.subhead}
            </p>
            <div className="intro mt-7 flex flex-col gap-3 sm:flex-row" style={{ ["--i" as string]: 7 }}>
              <CtaLink href="/#contact" event="cta_click" eventProps={{ location: "hero" }}>
                {cta.primary}
              </CtaLink>
              <CtaLink href="/#calculator" variant="secondary" event="cta_click" eventProps={{ location: "hero-calculator" }}>
                {cta.secondary}
              </CtaLink>
            </div>
            <div className="intro" style={{ ["--i" as string]: 8 }}>
              <RiskReversal className="mt-5" />
            </div>
          </div>
        </div>
      </div>
      <div className="relative mt-10 md:mt-14">
        <TicketRail dockets={hero.dockets} label={`${hero.preview.label}: one guest's first months`} />
      </div>
    </section>
  );
}
