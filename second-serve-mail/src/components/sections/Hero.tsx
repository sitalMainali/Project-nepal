import { Fragment } from "react";
import { cta, hero } from "@/content";
import { CtaLink } from "@/components/ui/CtaLink";
import { RiskReversal } from "@/components/ui/RiskReversal";
import { Tilt } from "@/components/motion/Tilt";

export function Hero() {
  const words = hero.headline.split(" ");
  return (
    <section aria-labelledby="hero-title" className="hero relative overflow-hidden bg-cream" data-pause-offscreen>
      {/* Drifting light behind everything */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="blob blob-a" />
        <div className="blob blob-b" />
        <div className="blob blob-c" />
      </div>
      <div aria-hidden="true" data-parallax="0.18" className="pointer-events-none absolute -right-24 -top-24">
        <svg className="rings h-[460px] w-[460px] opacity-40 md:opacity-90" viewBox="0 0 400 400">
          <circle cx="160" cy="200" r="150" fill="none" stroke="#A2475B" strokeWidth="1.5" />
          <circle cx="240" cy="200" r="150" fill="none" stroke="#EAC3CB" strokeWidth="1.5" />
        </svg>
      </div>

      <div className="relative mx-auto grid max-w-content grid-cols-1 gap-12 px-4 pb-20 pt-12 sm:px-6 md:pb-28 md:pt-20 lg:grid-cols-[1.15fr_1fr] lg:items-center">
        <div>
          <p className="intro mb-4 inline-flex rounded-full bg-surface px-3 py-1 text-sm font-semibold text-accent-dark" style={{ ["--i" as string]: 0 }}>
            {hero.eyebrow}
          </p>
          <h1 id="hero-title" aria-label={hero.headline} className="font-serif text-[2.6rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl">
            {words.map((w, i) => (
              <Fragment key={i}>
                <span aria-hidden="true" className="word">
                  <span style={{ ["--i" as string]: i + 1 }}>{w}</span>
                </span>{" "}
              </Fragment>
            ))}
          </h1>
          <p className="intro mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl" style={{ ["--i" as string]: words.length + 1 }}>
            {hero.subhead}
          </p>
          <div className="intro mt-8 flex flex-col gap-3 sm:flex-row" style={{ ["--i" as string]: words.length + 2 }}>
            <CtaLink href="/#contact" event="cta_click" eventProps={{ location: "hero" }}>
              {cta.primary}
            </CtaLink>
            <CtaLink href="/#calculator" variant="secondary" event="cta_click" eventProps={{ location: "hero-calculator" }}>
              {cta.secondary}
            </CtaLink>
          </div>
          <div className="intro" style={{ ["--i" as string]: words.length + 3 }}>
            <RiskReversal className="mt-5" />
          </div>
        </div>

        <Tilt className="relative mx-auto w-full max-w-md">
          <div aria-label={hero.preview.label} role="group" className="tilt-inner">
            <p className="intro mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted" style={{ ["--i" as string]: 3 }}>
              {hero.preview.label}
            </p>

            {/* Email preview */}
            <div className="pop float-a" style={{ ["--i" as string]: 4 }}>
              <div className="rounded-card bg-white p-5 shadow-[0_24px_60px_-24px_rgba(18,48,58,0.45)] ring-1 ring-line">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-surface font-serif font-semibold text-accent-dark" aria-hidden="true">
                    F&amp;E
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold">{hero.preview.email.from}</p>
                    <p className="truncate text-sm text-ink">{hero.preview.email.subject}</p>
                  </div>
                  <span className="ml-auto rounded-full bg-highlight/30 px-2 py-0.5 text-xs font-semibold text-ink">Sample</span>
                </div>
                <p className="mt-3 text-sm text-muted">{hero.preview.email.preview}</p>
              </div>
            </div>

            {/* SMS preview: typing dots, then the message */}
            <div className="pop float-b ml-6 mt-4 sm:ml-12" style={{ ["--i" as string]: 7 }}>
              <div className="rounded-card bg-surface p-5 shadow-[0_24px_60px_-28px_rgba(18,48,58,0.4)] ring-1 ring-line">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted">SMS · {hero.preview.sms.from}</p>
                  <span className="rounded-full bg-highlight/30 px-2 py-0.5 text-xs font-semibold text-ink">Sample</span>
                </div>
                <div className="sms-wrap mt-3">
                  <span className="typing" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <p className="sms-body rounded-2xl rounded-tl-sm bg-white px-4 py-3 text-[15px] leading-relaxed text-ink">{hero.preview.sms.body}</p>
                </div>
              </div>
            </div>

            {/* Booking chip: what the messages are for */}
            <div className="pop float-c absolute -bottom-6 -left-2 sm:-left-8" style={{ ["--i" as string]: 14 }}>
              <div className="flex items-center gap-3 rounded-full bg-ink py-2 pl-2 pr-5 text-cream shadow-[0_18px_40px_-18px_rgba(18,48,58,0.6)]">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-highlight text-ink" aria-hidden="true">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m5 12 5 5 9-10" />
                  </svg>
                </span>
                <span className="text-sm font-semibold">Sam booked a table for 2</span>
              </div>
            </div>
          </div>
        </Tilt>
      </div>

      <a href="#services" aria-label="Scroll to services" className="scroll-cue absolute bottom-5 left-1/2 hidden -translate-x-1/2 md:block">
        <span />
      </a>
    </section>
  );
}
