import Image from "next/image";
import { about, contact, healthCheck } from "@/content";
import { Section, SectionHeading } from "@/components/ui/Section";
import { RiskReversal } from "@/components/ui/RiskReversal";
import { GuaranteeBadge } from "@/components/ui/GuaranteeBadge";
import { T } from "@/components/ui/T";
import { AuditForm } from "@/components/forms/AuditForm";
import { HealthCheckForm } from "@/components/forms/HealthCheckForm";
import { BookingEmbed } from "./BookingEmbed";

export function About() {
  return (
    <Section id="about" labelledBy="about-title" tone="surface">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-[280px_1fr] md:items-center">
        <div className="mx-auto w-full max-w-[280px]" data-fade>
          {about.photo ? (
            <Image src={about.photo} alt={about.photoAlt} width={800} height={1067} sizes="280px" className="aspect-[4/5] w-full rounded-card object-cover object-top" />
          ) : (
            <div className="flex aspect-[4/5] w-full flex-col items-center justify-center rounded-card border-2 border-dashed border-line bg-cream p-6 text-center text-sm text-muted">
              <svg viewBox="0 0 40 40" className="mb-3 h-14 w-14" aria-hidden="true">
                <circle cx="15" cy="20" r="11" fill="none" stroke="#A2475B" strokeWidth="1.5" />
                <circle cx="25" cy="20" r="11" fill="none" stroke="#EAC3CB" strokeWidth="1.5" />
              </svg>
              <mark className="placeholder">[FOUNDER PHOTO]</mark>
            </div>
          )}
        </div>
        <div data-fade>
          <h2 id="about-title" className="section-title font-serif text-ink">
            <T>{about.heading}</T>
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink/85">
            {about.story.map((p, i) => (
              <p key={i}>
                <T>{p}</T>
              </p>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

export function HealthCheckSection() {
  return (
    <Section id="health-check" labelledBy="hc-title">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.3fr]">
        <div data-fade>
          <p className="mb-3 text-sm font-semibold text-accent-dark">Free, no call needed</p>
          <h2 id="hc-title" className="section-title font-serif text-ink">{healthCheck.heading}</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">{healthCheck.body}</p>
        </div>
        <div className="card bg-white" data-fade>
          <HealthCheckForm idPrefix="hc-section" />
        </div>
      </div>
    </Section>
  );
}

export function Contact() {
  return (
    <Section id="contact" labelledBy="contact-title" tone="surface">
      <SectionHeading id="contact-title" eyebrow="Get started" title={contact.heading} intro={contact.body} />
      <RiskReversal className="-mt-6 mb-6" />
      <GuaranteeBadge className="mb-10" />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div>
          <h3 className="mb-4 font-serif text-[1.65rem] leading-tight">{contact.bookingHeading}</h3>
          <BookingEmbed />
        </div>
        <div>
          <h3 className="mb-4 font-serif text-[1.65rem] leading-tight">{contact.formHeading}</h3>
          <div className="card bg-white">
            <AuditForm />
          </div>
        </div>
      </div>
    </Section>
  );
}
