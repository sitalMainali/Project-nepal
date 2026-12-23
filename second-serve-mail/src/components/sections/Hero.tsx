import { cta, hero } from "@/content";
import { CtaLink } from "@/components/ui/CtaLink";
import { RiskReversal } from "@/components/ui/RiskReversal";
import { GuaranteeBadge } from "@/components/ui/GuaranteeBadge";
import { Emph, plain } from "@/components/ui/Emph";
import { MessageStack } from "@/components/motion/MessageStack";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="hero relative overflow-hidden bg-accent text-cream">
      <div className="relative mx-auto grid max-w-content grid-cols-1 items-center gap-12 px-4 pb-16 pt-12 sm:px-6 md:pb-24 md:pt-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-10">
        <div>
          <p className="intro text-[15px] font-medium text-highlight" style={{ ["--i" as string]: 0 }}>
            {hero.eyebrow}
          </p>
          <h1 id="hero-title" aria-label={plain(hero.headline)} className="hero-title intro mt-5 font-serif text-cream" style={{ ["--i" as string]: 1 }}>
            <span aria-hidden="true"><Emph>{hero.headline}</Emph></span>
          </h1>
          <p id="hero-subhead" className="intro mt-7 max-w-[30rem] text-lg leading-relaxed text-cream/85 md:text-xl" style={{ ["--i" as string]: 3 }}>
            {hero.subhead}
          </p>
          <div className="intro mt-7" style={{ ["--i" as string]: 4 }}>
            <GuaranteeBadge />
          </div>
          <div className="intro mt-7 flex flex-col gap-3 sm:flex-row" style={{ ["--i" as string]: 4 }}>
            <CtaLink href="/#contact" className="hero-cta" event="cta_click" eventProps={{ location: "hero" }}>
              {cta.primary}
            </CtaLink>
          </div>
          <div className="intro" style={{ ["--i" as string]: 5 }}>
            <RiskReversal className="mt-5 !text-cream/80" />
          </div>
        </div>
        <MessageStack messages={hero.dockets} label={`${hero.preview.label}: one guest's first months`} />
      </div>
    </section>
  );
}
