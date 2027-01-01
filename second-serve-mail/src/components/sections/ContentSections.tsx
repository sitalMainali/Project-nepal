import Link from "next/link";
import { benefits, howItWorks, improvement, integrations, problems, servicePage, services } from "@/content";
import { Section, SectionHeading } from "@/components/ui/Section";
import { T } from "@/components/ui/T";

export function ProblemStrip() {
  const words = problems.heading.split(" ");
  return (
    <section aria-labelledby="problem-title" className="problem bg-ink text-cream">
      <div className="mx-auto max-w-content px-4 py-20 sm:px-6 md:py-32">
        <h2 id="problem-title" aria-label={problems.heading} className="lit font-serif" data-scroll-line>
          {words.map((w, i) => (
            <span key={i} aria-hidden="true" style={{ ["--w" as string]: i / words.length }}>
              {w}{" "}
            </span>
          ))}
        </h2>
        <ul className="mt-16 grid grid-cols-1 gap-x-10 gap-y-8 md:mt-24 md:grid-cols-3">
          {problems.items.map((p) => (
            <li key={p.title} className="border-t border-cream/20 pt-5" data-fade>
              <p className="font-serif text-2xl text-cream">{p.title}</p>
              <p className="mt-2 leading-relaxed text-cream/75">
                <T>{p.body}</T>
              </p>
              {p.source && <p className="mt-2 text-xs text-cream/70">Source: {p.source}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <Section id="services" labelledBy="services-title">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading id="services-title" title={services.heading} intro={services.intro} />
        </div>
        <div>
          <ol className="fires">
            {services.items.map((s) => (
              <li key={s.title} className="fire-row" data-fade>
                <p className="fire-when">{s.fires}</p>
                <div>
                  <h3 className="font-serif text-[1.75rem] leading-tight text-ink">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-8 leading-relaxed text-muted">
            {services.more.before}
            <Link href={servicePage.path} className="font-semibold text-accent-dark underline underline-offset-2">
              {services.more.link}
            </Link>
            {services.more.after}
          </p>
        </div>
      </div>
    </Section>
  );
}

export function IntegrationsStrip() {
  return (
    <section aria-labelledby="integrations-title" className="border-y border-line bg-surface">
      <div className="mx-auto flex max-w-content flex-col gap-3 px-4 py-6 sm:flex-row sm:items-center sm:gap-6 sm:px-6">
        <h2 id="integrations-title" className="flex-none font-sans text-sm font-semibold text-muted">
          {integrations.heading}
        </h2>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-base font-semibold text-ink">
          {integrations.tools.map((t) => (
            <li key={t}>
              <T>{t}</T>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <Section id="how-it-works" labelledBy="how-title" tone="surface">
      <SectionHeading id="how-title" eyebrow="Process" title={howItWorks.heading} intro={howItWorks.intro} />
      <div className="relative">
      <div aria-hidden="true" className="absolute left-[22px] top-0 h-full w-px bg-line md:left-0 md:top-[22px] md:h-px md:w-full" />
      <div aria-hidden="true" data-scroll-line className="line-fill absolute left-[21px] top-0 h-full w-[3px] rounded-full bg-accent md:left-0 md:top-[21px] md:h-[3px] md:w-full" />
      <ol className="relative grid grid-cols-1 gap-8 md:grid-cols-4 md:gap-6">
        {howItWorks.steps.map((s, i) => (
          <li key={s.title} className="relative pl-16 md:pl-0 md:pt-16" data-fade>
            <span className="step-dot absolute left-0 top-0 flex h-11 w-11 items-center justify-center rounded-full bg-accent font-serif text-xl text-white ring-4 ring-surface">
              {i + 1}
            </span>
            <p className="text-sm font-semibold text-accent-dark">
              <T>{s.when}</T>
            </p>
            <h3 className="mt-1 font-serif text-3xl text-ink">{s.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{s.body}</p>
          </li>
        ))}
      </ol>
      </div>
    </Section>
  );
}

export function Improvement() {
  return (
    <Section id="improve" labelledBy="improve-title">
      <SectionHeading id="improve-title" title={improvement.heading} intro={improvement.intro} />
      <ul className="grid grid-cols-1 gap-x-12 gap-y-9 sm:grid-cols-2">
        {improvement.items.map((b) => (
          <li key={b.title} className="benefit border-t border-line pt-5" data-fade>
            <h3 className="font-serif text-2xl text-ink">{b.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{b.body}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Benefits() {
  return (
    <Section id="why-us" labelledBy="benefits-title">
      <SectionHeading id="benefits-title" eyebrow="What we do better" title={benefits.heading} />
      <ul className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.items.map((b) => (
          <li key={b.title} className="benefit border-t border-line pt-5" data-fade>
            <h3 className="font-serif text-2xl text-ink">{b.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{b.body}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
