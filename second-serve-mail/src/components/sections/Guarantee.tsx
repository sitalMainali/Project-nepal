import { cta, grandSlam } from "@/content";
import { CtaLink } from "@/components/ui/CtaLink";
import { Emph } from "@/components/ui/Emph";
import { CheckIcon } from "@/components/ui/Icons";
import { Section } from "@/components/ui/Section";

export function Guarantee() {
  return (
    <Section id="guarantee" labelledBy="guarantee-title" tone="ink">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-20">
        <p aria-hidden="true" className="section-title font-serif !text-[clamp(9rem,26vw,20rem)] !leading-[0.9] text-highlight">
          {grandSlam.figure}
        </p>
        <div>
          <h2 id="guarantee-title" className="section-title font-serif text-cream">
            <Emph>{grandSlam.heading}</Emph>
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cream/90">{grandSlam.body}</p>
          <h3 className="mt-7 font-sans text-lg font-semibold">{grandSlam.conditionsHeading}</h3>
          <ul className="mt-3 max-w-2xl space-y-2">
            {grandSlam.conditions.map((c) => (
              <li key={c} className="flex gap-2">
                <CheckIcon className="mt-0.5 h-5 w-5 flex-none text-highlight" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-cream/85">{grandSlam.terms}</p>
          <CtaLink href="/#contact" className="mt-7" event="cta_click" eventProps={{ location: "guarantee" }}>
            {cta.primary}
          </CtaLink>
        </div>
      </div>
    </Section>
  );
}
